# Python script examples

A Python script is a `.py` file. [Install QUEL-QAL](Getting-Started#install-from-pypi), then use the same terminal with your `.venv` active.

## Run your first image analysis

If you downloaded the ZIP or cloned the repository, start from the [repository root](Getting-Started#run-scripts-from-the-repository-root) with `.venv` active.

To try just this example, use **Download raw file** on GitHub. Inside `quel-qal-work`, create the folders `qal/examples/concentration_rcs` and save `concentration_automatic_example.py` there. Run the command from `quel-qal-work`, where you can see the `qal` folder. [Concentration example script](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/concentration_rcs/concentration_automatic_example.py)

```text
python qal/examples/concentration_rcs/concentration_automatic_example.py
```

The first startup may take about 30 seconds before output appears. Later runs are often faster. If QUEL-QAL needs to download the supplied 16-bit TIFF, the download time also depends on your internet connection. The script detects the wells automatically. Close the plot windows when you finish viewing them so the script can continue.

Open `qal/examples/concentration_rcs/concentration_automatic_example_results` to find the ROI overlay, concentration curve, statistics, and target metadata. [Concentration target analysis](Concentration-Target-Analysis)

## Choose a script

With `.venv` active, run these commands from the [repository root](Getting-Started#run-scripts-from-the-repository-root). Each path includes the example's folder and Python filename. Target preset lookup is in `qal/examples/general` because it applies to several products.

| Command | What you do | Guide |
| --- | --- | --- |
| `python qal/examples/general/target_preset_lookup_example.py` | Supply a SKU or serial as an argument or use the built-in query. | [Target preset lookup](Target-Preset-Lookup) |
| `python qal/examples/concentration_rcs/concentration_automatic_example.py` | Let the detector find the wells. | [Concentration target analysis](Concentration-Target-Analysis) |
| `python qal/examples/concentration_rcs/concentration_gui_example.py` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `python qal/examples/concentration_rcs/concentration_sku_gui_example.py` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `python qal/examples/depth_rds/depth_automatic_example.py` | Let the detector find the wells. | [Depth target analysis](Depth-Target-Analysis) |
| `python qal/examples/depth_rds/depth_gui_example.py` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `python qal/examples/depth_rds/depth_sku_gui_example.py` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `python qal/examples/resolution_rrt/resolution_gui_example.py` | Place two registration markers and review the live profiles. | [Interactive resolution analysis](Interactive-Resolution-Analysis) |
| `python qal/examples/radiometric_emitter_ret/ret_gui_example.py` | Click the center of the emitter on the light frame and confirm. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `python qal/examples/radiometric_emitter_ret/ret_light_frame_automatic_analysis_example.py` | Let the detector choose the emitter. The default sample has a matched dark frame. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `python qal/examples/depth_resolution_dr/depth_resolution_example.py` | Select four phantom edges and confirm the crop. | [Depth-resolution phantom analysis](Depth-Resolution-Phantom-Analysis) |
| `python qal/examples/uniformity_distortion_rud/uniformity_good_system_example.py` | Review the uniformity map and profiles for the built-in flat-field dataset. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `python qal/examples/uniformity_distortion_rud/uniformity_poor_system_example.py` | Review the non-uniform dataset and tuned detection settings. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `python qal/examples/uniformity_distortion_rud/distortion_full_fov_example.py` | Review the distortion map across the field of view. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `python qal/examples/uniformity_distortion_rud/distortion_sub_fov_example.py` | Review the distortion map for a subregion. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `python qal/examples/lung_phantom/lung_phantom_example.py` | Watch registration and review the inclusion metrics. | [Lung phantom analysis](Lung-Phantom-Analysis) |
| `python qal/examples/lung_phantom/create_lung_reference.py` | Use the built-in image pair to generate a reference and inclusion mask. | [Creating a lung reference](Lung-Phantom-Analysis#creating-lung-reference-image) |

## Use your own images and save the results

1. Open the example's `.py` file in a text editor. For example, the depth picker is `qal/examples/depth_rds/depth_gui_example.py` in the extracted archive or checkout.
2. Find `IMAGE_PATH`, or `image_dir` inside `main()` in the RUD scripts. Put the full path in quotes, such as `"/Users/me/Documents/target.tiff"` or `"C:/Users/me/Documents/target.tiff"`. Leave one active assignment per setting. Lines that start with `#` are comments.
3. For RCS or RDS, check the product tag or SKU so the script attaches the correct well labels. For RET, use a matching dark frame or set `DARK_FRAME_PATH = None` for raw light-frame measurements.
4. Save the file and rerun the command. With `SAVE_RESULTS = True`, most examples create a `<name>_results` folder beside the script for built-in samples or beside the input file for an image path. Where available, `SAVE_SOURCE_IMAGES = True` copies the original built-in samples. The RUD scripts have their own output settings described in their sections.
