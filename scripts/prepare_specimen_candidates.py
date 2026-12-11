"""Stage a separate review pack; NEVER edit the runtime asset registry or existing photos.
Requires Pillow and network access. Validate canonical Commons metadata, license, artist,
original SHA1 and decoded dimensions. Candidate status always remains pending visual review.
"""
import argparse, hashlib, html, io, json, pathlib, re, time, urllib.parse, urllib.request
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT=pathlib.Path(__file__).resolve().parents[1]
HOSTS={"commons.wikimedia.org","upload.wikimedia.org"}
UA="ManabitaneElementAtlas/1.0 (specimen candidate review; https://github.com/Kou-no1/genso-no-hoshi)"
Image.MAX_IMAGE_PIXELS=30_000_000
def checked_url(url,hosts=HOSTS):
    p=urllib.parse.urlsplit(url)
    if p.scheme!="https" or p.hostname not in hosts or p.username or p.password or p.port not in (None,443):raise ValueError("Unapproved URL")
    return url
class RedirectGuard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        checked_url(newurl)
        return super().redirect_request(req,fp,code,msg,headers,newurl)
def fetch(url,limit):
    checked_url(url)
    opener=urllib.request.build_opener(RedirectGuard())
    req=urllib.request.Request(url,headers={"User-Agent":UA})
    with opener.open(req,timeout=20) as res:
        checked_url(res.geturl());data=res.read(limit+1)
    if len(data)>limit:raise ValueError("Download exceeds limit")
    return data
def plain(s):return " ".join(html.unescape(re.sub(r"<[^>]+>"," ",s or "")).split())
def normalized(s):return s.replace("_"," ").strip().casefold()
def norm_license(s):return (s or "").replace("http://","https://").rstrip("/")
def extract_info(c,payload):
    pages=list(payload["query"]["pages"].values())
    if len(pages)!=1:raise ValueError("Expected exactly one source page")
    page=pages[0]
    if normalized(page["title"])!=normalized("File:"+c["file"]):raise ValueError("Canonical title differs")
    info=page["imageinfo"][0];meta=info["extmetadata"]
    value=lambda k:plain(meta.get(k,{}).get("value",""))
    license_url=norm_license(value("LicenseUrl"))
    expected=norm_license(c["license"])
    if expected.endswith("/mark/1.0"):
        if "public domain" not in value("LicenseShortName").lower() or value("Copyrighted").lower()!="false":raise ValueError("Public domain metadata needs review")
    elif license_url!=expected:raise ValueError("License differs; needs review")
    if not value("Artist"):raise ValueError("Missing attribution")
    # Exact author comparison with a deliberately small list of manually reviewed aliases.
    aliases={"choij":["choij"],"w. oelen":["w. oelen","w oelen"],"tim denholm":["tim denholm","tjdenholm"],"jurii":["jurii"],"nefronus":["nefronus"],"hi-res images of chemical elements":["hi-res images of chemical elements","jurii"]}
    artist=value("Artist").lower()
    if not any(a in artist for a in aliases.get(c["credit"].lower(),[c["credit"].lower()])):raise ValueError("Artist differs; needs review")
    if [info["width"],info["height"]]!=c["originalSize"]:raise ValueError("Dimensions differ from source-page record")
    if info.get("mime") not in ("image/jpeg","image/png"):raise ValueError("Unsupported source MIME")
    checked_url(info["url"],{"upload.wikimedia.org"})
    filename=urllib.parse.unquote(urllib.parse.urlsplit(info["url"]).path.rsplit("/",1)[-1])
    if normalized(filename)!=normalized(c["file"]):raise ValueError("Original filename differs")
    if not info.get("sha1"):raise ValueError("No source checksum")
    return info,{"artist":value("Artist"),"license":c["license"],"licenseName":value("LicenseShortName"),"attribution":value("Attribution")}
def verify_sha(raw,source):
    actual=hashlib.sha1(raw).hexdigest()
    if re.fullmatch("[0-9a-fA-F]{40}",source):ok=actual==source.lower()
    elif re.fullmatch("[0-9a-zA-Z]{1,32}",source):ok=int(actual,16)==int(source,36)
    else:ok=False
    if not ok:raise ValueError("Original SHA1 differs")
    return actual
def normalize_image(im,expected):
    """Accept raw dimensions or the documented EXIF-oriented dimensions only.
    A reversed width/height alone is not evidence of an orientation match.
    """
    raw=list(im.size)
    orientation=int(im.getexif().get(274,1))
    if orientation not in range(1,9):raise ValueError("Invalid EXIF orientation")
    if min(raw)<500:raise ValueError("Source resolution below minimum")
    im.load()
    normalized=ImageOps.exif_transpose(im)
    oriented=list(normalized.size)
    expected_oriented=raw[::-1] if orientation in (5,6,7,8) else raw
    if oriented!=expected_oriented:raise ValueError("Unexpected orientation transform")
    if expected!=raw and not (orientation in (5,6,7,8) and expected==oriented):
        raise ValueError("Unexpected image dimensions")
    return normalized.convert("RGB"),{"rawSize":raw,"orientedSize":oriented,"exifOrientation":orientation}

def prepare(c,out):
    api="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","prop":"imageinfo","iiprop":"url|size|mime|sha1|extmetadata","titles":"File:"+c["file"]})
    info,credit=extract_info(c,json.loads(fetch(api,4*1024*1024)))
    raw=fetch(info["url"],24*1024*1024)
    digest=verify_sha(raw,info["sha1"])
    with Image.open(io.BytesIO(raw)) as im:
        im,orientation_meta=normalize_image(im,c["originalSize"])
        im.thumbnail((1800,1800),Image.Resampling.LANCZOS)
        buf=io.BytesIO();im.save(buf,"WEBP",quality=91,method=6);data=buf.getvalue();size=list(im.size)
    with Image.open(io.BytesIO(data)) as im:
        im.load()
        if im.format!="WEBP" or list(im.size)!=size:raise ValueError("WebP decode failed")
        thumb=im.copy();thumb.thumbnail((232,172))
    dst=out/f'{c["z"]:03}.webp';dst.write_bytes(data)
    return {**c,**credit,**orientation_meta,"originalURL":info["url"],"originalSHA1":digest,"stagedFile":dst.name,"renderedSize":size,"sha256":hashlib.sha256(data).hexdigest(),"bytes":len(data),"gitBlobSHA1":hashlib.sha1(b"blob "+str(len(data)).encode()+b"\x00"+data).hexdigest(),"status":"staged-pending-visual-review","changes":"EXIF orientation, resize, WebP; original license retained"},thumb
def validate_replacement(c, accepted):
    """Do not stage a stale, same-source or non-improving replacement."""
    current=accepted.get(c["z"])
    if current is None:raise ValueError("Replacement requires an accepted photo")
    expected=c["expectedCurrent"]
    if expected!={"sha256":current["sha256"],"sourcePage":current["page"],"renderedSize":current["renderedSize"]}:raise ValueError("Accepted photo changed; review again")
    if c["page"]==current["page"]:raise ValueError("Replacement source is unchanged")
    if min(c["originalSize"])<=min(current["renderedSize"]):raise ValueError("No resolution improvement")
    return current

def main():
    parser=argparse.ArgumentParser();parser.add_argument("--output");parser.add_argument("--replacement",action="store_true");args=parser.parse_args()
    out=(ROOT/(args.output or ("photo-replacement-review" if args.replacement else "photo-candidate-review"))).resolve()
    if out==ROOT or out in (ROOT/"assets").parents or out==ROOT/"assets" or ROOT/"assets" in out.parents or ROOT/"src" in out.parents or out==ROOT/"src":raise ValueError("Review output must not be a runtime directory")
    out.mkdir(parents=True,exist_ok=True)
    catalog="specimen-replacement-candidates.json" if args.replacement else "specimen-candidates.json"
    candidates=json.loads((ROOT/"assets"/catalog).read_text(encoding="utf-8"))
    accepted={p["z"]:p for p in json.loads((ROOT/"assets/specimens/manifest.json").read_text(encoding="utf-8"))}
    records=[];failed=[];thumbs=[]
    for c in candidates:
        if c["status"].startswith("held-") or c["status"]=="accepted-supplemental" or (not args.replacement and c["z"] in accepted):continue
        try:
            if args.replacement:validate_replacement(c,accepted)
            r,im=prepare(c,out);records.append(r);thumbs.append((r,im));print("STAGED",c["z"],r["renderedSize"],r["bytes"],flush=True);print("STAGED_METADATA",json.dumps({k:r[k] for k in ("z","file","artist","license","licenseName","attribution","originalURL","originalSHA1","originalSize","rawSize","orientedSize","exifOrientation","renderedSize","sha256","gitBlobSHA1","bytes")},ensure_ascii=False),flush=True)
        except Exception as e:
            failed.append({"z":c["z"],"reason":str(e)});print("HELD",c["z"],str(e),flush=True)
        time.sleep(1)
    (out/"report.json").write_text(json.dumps({"staged":records,"held":failed,"acceptedNew":0,"mode":"replacement" if args.replacement else "new","acceptedReplacements":0},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if thumbs:
        sheet=Image.new("RGB",(768,((len(thumbs)+2)//3)*215),"#f2f4f6");draw=ImageDraw.Draw(sheet);font=ImageFont.load_default()
        for i,(r,im) in enumerate(thumbs):
            x=(i%3)*256;y=(i//3)*215;sheet.paste(im,(x+(256-im.width)//2,y+4));draw.text((x+10,y+182),f'No. {r["z"]:03} / PENDING REVIEW',fill="#17283b",font=font)
        sheet.save(out/"contact-sheet.png")
    print(f"STAGED {len(records)} / HELD {len(failed)} / ACCEPTED 0",flush=True)
if __name__=="__main__":main()
