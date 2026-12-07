"""Explicitly import attributed specimen photos into WebP. Requires Pillow and internet."""
import hashlib, io, json, pathlib, time, urllib.request, urllib.parse
from PIL import Image, ImageOps
ROOT=pathlib.Path(__file__).resolve().parents[1]
catalog=json.loads((ROOT/"assets/photo-catalog.json").read_text(encoding="utf8"))
out=ROOT/"assets/specimens";out.mkdir(parents=True,exist_ok=True)
manifest=[]
for p in catalog:
    z=p["z"]; path=out/f"{z:03}.webp"
    try:
        u=urllib.parse.urlparse(p["url"])
        if u.scheme!="https" or u.hostname not in ("upload.wikimedia.org","images-of-elements.com"):
            raise ValueError("Unapproved source")
        req=urllib.request.Request(p["url"],headers={"User-Agent":"ManabitaneElementAtlas/0.2 (educational image import; https://github.com/Kou-no1/genso-no-hoshi)"})
        with urllib.request.urlopen(req,timeout=30) as resp:
            raw=resp.read(25*1024*1024+1)
        if len(raw)>25*1024*1024: raise ValueError("Image too large")
        with Image.open(io.BytesIO(raw)) as im:
            im.load(); im=ImageOps.exif_transpose(im); size=im.size
            if min(size)<200: raise ValueError("Source resolution below minimum")
            im.thumbnail((1800,1800),Image.Resampling.LANCZOS)
            if im.mode not in ("RGB","RGBA"): im=im.convert("RGB")
            output=io.BytesIO(); im.save(output,format="WEBP",quality=90,method=6)
            data=output.getvalue(); rendered_size=im.size
        path.write_bytes(data)
        manifest.append({**p,"originalSize":size,"renderedSize":rendered_size,"sha256":hashlib.sha256(data).hexdigest(),"bytes":len(data),"changes":"EXIF orientation, resize, WebP encoding"})
        print(z,rendered_size,len(data),flush=True)
    except Exception as e:
        print(z,"FAILED",str(e),flush=True)
    time.sleep(1)
(out/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf8")
print(f"Imported {len(manifest)}/{len(catalog)}")
if len(manifest)!=len(catalog):raise SystemExit(1)
