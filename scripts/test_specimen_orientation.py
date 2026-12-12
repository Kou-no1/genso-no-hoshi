"""Offline regression checks for image dimension and EXIF validation."""
import unittest, io
from PIL import Image
from prepare_specimen_candidates import normalize_image, validate_replacement
class OrientationTest(unittest.TestCase):
    def img(self,size=(800,600),orientation=1):
        im=Image.new("RGB",size)
        im.getexif()[274]=orientation
        b=io.BytesIO()
        im.save(b,format="JPEG",exif=im.getexif())
        return Image.open(io.BytesIO(b.getvalue()))
    def test_normal(self):
        im,meta=normalize_image(self.img(),[800,600])
        self.assertEqual(meta,{"rawSize":[800,600],"orientedSize":[800,600],"exifOrientation":1})
        self.assertEqual(im.size,(800,600))
    def test_rotated_raw_or_display_dimensions(self):
        for orientation in (5,6,7,8):
            for expected in ([800,600],[600,800]):
                im,meta=normalize_image(self.img(orientation=orientation),expected)
                self.assertEqual(im.size,(600,800))
                self.assertEqual(meta["exifOrientation"],orientation)
    def test_reject_reversed_without_orientation(self):
        with self.assertRaisesRegex(ValueError,"Unexpected image dimensions"):
            normalize_image(self.img(),[600,800])
    def test_reject_arbitrary_mismatch(self):
        with self.assertRaisesRegex(ValueError,"Unexpected image dimensions"):
            normalize_image(self.img(orientation=6),[601,800])
    def test_reject_tiny_original(self):
        with self.assertRaisesRegex(ValueError,"minimum"):
            normalize_image(self.img(size=(499,800)),[499,800])
    def test_reject_invalid_orientation(self):
        with self.assertRaisesRegex(ValueError,"Invalid EXIF"):
            normalize_image(self.img(orientation=9),[800,600])
class ReplacementTest(unittest.TestCase):
    def setUp(self):
        self.current={"sha256":"a"*64,"page":"old","renderedSize":[600,700]}
        self.accepted={25:self.current}
        self.c={"z":25,"page":"new","originalSize":[3000,2500],"expectedCurrent":{"sha256":"a"*64,"sourcePage":"old","renderedSize":[600,700]}}
    def test_valid(self):
        self.assertEqual(validate_replacement(self.c,self.accepted),self.current)
    def test_stale(self):
        self.c["expectedCurrent"]["sha256"]="b"*64
        with self.assertRaisesRegex(ValueError,"changed"):validate_replacement(self.c,self.accepted)
    def test_missing(self):
        with self.assertRaisesRegex(ValueError,"accepted photo"):validate_replacement(self.c,{})
    def test_same_source(self):
        self.c["page"]="old"
        with self.assertRaisesRegex(ValueError,"unchanged"):validate_replacement(self.c,self.accepted)
    def test_non_improving(self):
        self.c["originalSize"]=[2000,600]
        with self.assertRaisesRegex(ValueError,"improvement"):validate_replacement(self.c,self.accepted)
if __name__=="__main__":unittest.main()
