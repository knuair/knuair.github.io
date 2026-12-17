# New York satellite comparison

Landsat 8 imagery courtesy of the U.S. Geological Survey (USGS). The Operational Land Imager acquired the scene on 3 October 2020. The view covers Manhattan and parts of the surrounding New York metropolitan area.

## Source and reuse

USGS [places its own data in the U.S. public domain](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits). Its [Landsat policy](https://www.usgs.gov/faqs/are-there-any-restrictions-use-or-redistribution-landsat-data) allows unrestricted use and redistribution and requests a [source credit](https://www.usgs.gov/centers/eros/data-citation). This statement covers the source imagery only.

- [Landsat 8 Collection 1 Level-1 scene metadata](https://storage.googleapis.com/gcp-public-data-landsat/LC08/01/013/032/LC08_L1TP_013032_20201003_20201015_01_T1/LC08_L1TP_013032_20201003_20201015_01_T1_MTL.txt) for `LC08_L1TP_013032_20201003_20201015_01_T1`, distributed through the Google Cloud public Landsat archive.
- The [USGS band guide](https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites) lists the native resolutions. PAN uses the measured 15 m panchromatic band 8. RGB combines the 30 m red, green and blue bands 4, 3 and 2 from the same acquisition with band 8 to sharpen spatial detail.

## Display processing

The RGB bands were aligned to the panchromatic grid with cubic resampling and fused using GDAL weighted Brovey pansharpening with weights of 0.53, 0.47 and 0 for red, green and blue. Both views share pixel edges from (570127.5, 4502497.5) to (596197.5, 4518997.5) in WGS 84 / UTM zone 18N (EPSG 32618).

The `earth-pan-1738.webp` and `earth-rgb-1738.webp` files use the native 1738 × 1100 pixel PAN grid. The smaller `earth-pan.webp` and `earth-rgb.webp` files cover the same area on a 790 × 500 grid sampled with a Lanczos filter. Display ranges in digital numbers were 6320–13120 for PAN and 6110–13600, 6530–12750 and 6970–12950 for red, green and blue, with a display exponent of 0.80. Use the original measurements for quantitative analysis.
