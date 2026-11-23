# Selection and image handling

QUEL-QAL v0.3.0 includes interactive tools for choosing well centers and resolution lines. Start with the [Python script index](Python-Script-Examples) for terminal commands or the [Jupyter notebook index](Jupyter-Notebook-Examples) for browser instructions.

| Task | Guide |
| --- | --- |
| Complete a concentration or depth grid from a few wells | [Interactive well grids](Interactive-Well-Grids) |
| Measure one or a few wells manually | [Manual wells and a background Control](Interactive-Well-Grids#measure-a-partial-target) |
| Adjust USAF chart lines and see the profiles update | [Interactive resolution analysis](Interactive-Resolution-Analysis) |
| Select a single emitter on a light frame | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| Match well labels to a target SKU or serial | [Target preset lookup](Target-Preset-Lookup) |

## Read an image for analysis

```python
from qal.util import describe_stored_values, load_grayscale_image

image = load_grayscale_image("target.tiff")
print(describe_stored_values(image).summary())
```

The loader preserves stored grayscale values and dtype. For example, a `uint16` TIFF with samples from 0 to 255 keeps those values. RGB images are converted to floating-point luminance using scikit-image's weights. RGBA inputs are composited onto white first. For a grayscale multi-page stack, the loader normally uses the first page. Select the intended channel or page explicitly for a dataset with an unusual axis layout. A last dimension of 3 or 4 is interpreted as color.

For channel-specific work, extract the acquisition channel before analysis. Keep original grayscale acquisitions where quantitative stored intensities matter. JPEG compression can alter pixel values. The v0.3.0 utilities also include corner-overlay detection and removal for images with labels or graphics near the corners. Inspect the affected area before measuring. [v0.3.0 image utilities](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/qal/util/_image.py)

## Save and reuse selections

The grid and RRT examples save confirmed selections in YAML or JSON. Use saved coordinates on images with matching dimensions, orientation, and registration. For a cropped RRT chart, use the same crop geometry when reusing its coordinates. Keep the ROI overlay and statistics with the selection so you can tell which image and regions were measured.

Figures labeled as scripted captures show the release's Matplotlib figure after simulated selections. Older guide animations show a synthetic well grid or the USAF template and are labeled where they appear. Acquisition results in this wiki come from the repository samples identified in their captions.
