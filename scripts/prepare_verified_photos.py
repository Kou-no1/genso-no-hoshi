"""Prepare locally stored, individually licensed specimen photographs for human review.
This script never changes the app or main. Only verified Commons files are accepted.
"""
import hashlib, html, io, json, pathlib, re, time, urllib.parse, urllib.request
from PIL import Image, ImageOps, ImageDraw, ImageFont
ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT/"assets/specimens";OUT.mkdir(parents=True,exist_ok=True)
QA=ROOT/"photo-review";QA.mkdir(exist_ok=True)
catalog=json.loads((ROOT/"assets/photo-catalog.json").read_text(encoding="utf8"))
ua="ManabitaneElementAtlas/0.9 (educational specimen review; https://github.com/Kou-no1/genso-no-hoshi)"
def read_url(url,limit,attempts=2):
    parsed=urllib.parse.urlparse(url)
    if parsed.scheme!="https" or parsed.hostname not in ("commons.wikimedia.org","upload.wikimedia.org"):
        raise ValueError("Unapproved source")
    for i in range(attempts):
        try:
            req=urllib.request.Request(url,headers={"User-Agent":ua})
            with urllib.request.urlopen(req,timeout=25) as resp:
                final=urllib.parse.urlparse(resp.geturl())
                if final.scheme!="https" or final.hostname not in ("commons.wikimedia.org","upload.wikimedia.org"):raise ValueError("Unexpected redirect")
                data=resp.read(limit+1)
            if len(data)>limit:raise ValueError("File too large")
            return data
        except Exception:
            if i+1==attempts:raise
            time.sleep(3)
def plain(s):return html.unescape(re.sub(r"<[^>]*>"," ",s or "")).replace("\xa0"," ").strip()
def normalize_license(url):
    return (url or "").replace("http://","https://").rstrip("/")
def license_for(meta):
    short=plain(meta.get("LicenseShortName",{}).get("value",""))
    url=normalize_license(meta.get("LicenseUrl",{}).get("value",""))
    copyrighted=plain(meta.get("Copyrighted",{}).get("value","")).lower()
    if re.fullmatch(r"https://creativecommons\.org/licenses/(by|by-sa)/[0-9.]+",url):
        return url+"/",short
    if url=="https://creativecommons.org/publicdomain/zero/1.0":
        return url+"/",short
    if ("public domain" in short.lower() or short.lower()=="pd") and copyrighted in ("","false"):
        return "https://creativecommons.org/publicdomain/mark/1.0/",short
    raise ValueError("Unsupported license: "+short+" "+url)
manifest=json.loads((OUT/"manifest.json").read_text(encoding="utf8"))
manifest=[p for p in manifest if p["z"] not in (26,29)]
failures=[];seen={p["sha256"] for p in manifest};thumbs=[]
for p in catalog:
    if p["z"] not in (26,29):continue
    z=p["z"]
    if z==26:
        name="Iron,_electrolytic.jpg"
        h=hashlib.md5(name.encode("utf8")).hexdigest()
        p["url"]="https://upload.wikimedia.org/wikipedia/commons/"+h[0]+"/"+h[:2]+"/"+name
    try:
        if urllib.parse.urlparse(p["url"]).hostname!="upload.wikimedia.org":
            raise ValueError("Non-Commons source needs separate manual review")
        filename=urllib.parse.unquote(urllib.parse.urlparse(p["url"]).path.rsplit("/",1)[1])
        api="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","format":"json","prop":"imageinfo","iiprop":"url|size|extmetadata","titles":"File:"+filename})
        obj=json.loads(read_url(api,4*1024*1024))
        pages=list(obj["query"]["pages"].values())
        page=pages[0]
        canonical=page.get("title","").removeprefix("File:").replace("_"," ")
        if canonical.casefold()!=filename.replace("_"," ").casefold():
            raise ValueError("Canonical title mismatch: "+repr(canonical)+" != "+repr(filename))
        info=page["imageinfo"][0]
        meta=info["extmetadata"]
        license_url,license_name=license_for(meta)
        if normalize_license(license_url)!=normalize_license(p["license"]):
            print("LICENSE CHANGE",z,p["license"],"->",license_url,flush=True)
            raise ValueError("License differs from catalogue; human review needed")
        artist=plain(meta.get("Artist",{}).get("value",""))
        if not artist:raise ValueError("Missing attribution")
        src=info["url"]
        source_name=urllib.parse.unquote(urllib.parse.urlparse(src).path.rsplit("/",1)[-1]).replace("_"," ")
        if source_name.casefold()!=filename.replace("_"," ").casefold():
            # The catalogue URL already addresses this named file; the Commons API confirms its exact canonical title and license.
            # Keep using that direct original URL rather than accepting an unrelated API URL.
            print("URL FORM",z,"api basename:",repr(source_name),"canonical:",repr(canonical),flush=True)
            src=p["url"]
        raw=read_url(src,25*1024*1024)
        with Image.open(io.BytesIO(raw)) as im:
            im.load();im=ImageOps.exif_transpose(im);original_size=im.size
            if min(original_size)<300:raise ValueError("Source resolution below 300px")
            im.thumbnail((1800,1800),Image.Resampling.LANCZOS)
            im=im.convert("RGB")
            stream=io.BytesIO();im.save(stream,"WEBP",quality=91,method=6)
            data=stream.getvalue();size=im.size
        digest=hashlib.sha256(data).hexdigest()
        if digest in seen:raise ValueError("Duplicate image bytes")
        seen.add(digest)
        with Image.open(io.BytesIO(data)) as check:
            check.load()
            if check.size!=size:raise ValueError("WebP validation failed")
            thumb=check.copy();thumb.thumbnail((220,152),Image.Resampling.LANCZOS)
        path=OUT/f"{z:03}.webp";path.write_bytes(data)
        rec={**p,"local":"./assets/specimens/"+path.name,"verifiedCredit":artist,"verifiedLicense":license_url,"verifiedLicenseName":license_name,"verifiedAttribution":plain(meta.get("Attribution",{}).get("value","")),"sourcePage":info.get("descriptionurl",p["page"]),"originalSize":list(original_size),"renderedSize":list(size),"sha256":digest,"bytes":len(data),"changes":"EXIF orientation, resize, WebP encoding; same license as original"}
        manifest.append(rec);thumbs.append((z,thumb,filename))
        print("VERIFIED",z,size,len(data),artist,license_name,flush=True)
    except Exception as e:
        failures.append({"z":z,"reason":str(e)});print("SKIP",z,str(e),flush=True)
    time.sleep(1.1)
manifest.sort(key=lambda x:x["z"])
(OUT/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
(QA/"report.json").write_text(json.dumps({"verified":manifest,"skipped":failures},ensure_ascii=False,indent=2),encoding="utf8")
if thumbs:
    width=1000;height=((len(thumbs)+3)//4)*200
    canvas=Image.new("RGB",(width,height),"#17283b");draw=ImageDraw.Draw(canvas)
    font=ImageFont.load_default()
    for i,(z,im,filename) in enumerate(thumbs):
        x=i%4*250;y=i//4*200
        canvas.paste(im,(x+(250-im.width)//2,y+8))
        draw.text((x+8,y+165),f"Element {z:03} / "+filename[:35],fill="white",font=font)
    canvas.save(QA/"contact-sheet.png")
print(f"Verified {len(manifest)}/{len(catalog)}. A human must review the image contents before integration.",flush=True)
