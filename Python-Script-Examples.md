# Python script examples

A Python script is a `.py` file. Run each example with `python -m` from the repository root after [installing from GitHub and activating the environment](Getting-Started). Leave the environment active as you work through the examples.

## Run an example without a selection window

Start with target lookup. This command prints a product preset and skips writing files.

```text
python -m qal.examples.general.target_preset_lookup_example --no-save
```

Next, analyze the built-in concentration image. The script detects the wells automatically. Plot windows may open during analysis. Close them when you finish viewing them so that the script can continue or return to the terminal.

```text
python -m qal.examples.concentration_rcs.concentration_automatic_example
```

Open `qal/examples/concentration_rcs/concentration_automatic_example_results/` to find the ROI overlay, concentration curve, statistics, and resolved target metadata. [Concentration target analysis](Concentration-Target-Analysis)

## Choose a script

Copy the command for your target. The middle column describes any input the example asks for.

| Script command | What you do | Guide |
| --- | --- | --- |
| `python -m qal.examples.general.target_preset_lookup_example` | Supply a SKU or serial as an argument or use the built-in query. | [Target preset lookup](Target-Preset-Lookup) |
| `python -m qal.examples.concentration_rcs.concentration_automatic_example` | Let the detector find the wells. | [Concentration target analysis](Concentration-Target-Analysis) |
| `python -m qal.examples.concentration_rcs.concentration_gui_example` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `python -m qal.examples.concentration_rcs.concentration_sku_gui_example` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `python -m qal.examples.depth_rds.depth_automatic_example` | Let the detector find the wells. | [Depth target analysis](Depth-Target-Analysis) |
| `python -m qal.examples.depth_rds.depth_gui_example` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `python -m qal.examples.depth_rds.depth_sku_gui_example` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `python -m qal.examples.resolution_rrt.resolution_gui_example` | Place two registration markers and review the live profiles. | [Interactive resolution analysis](Interactive-Resolution-Analysis) |
| `python -m qal.examples.radiometric_emitter_ret.ret_gui_example` | Click the center of the emitter on the light frame and confirm. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `python -m qal.examples.radiometric_emitter_ret.ret_light_frame_automatic_analysis_example` | Let the detector choose the emitter. The default sample has a matched dark frame. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `python -m qal.examples.depth_resolution_dr.depth_resolution_example` | Select four phantom edges and confirm the crop. | [Depth-resolution phantom analysis](Depth-Resolution-Phantom-Analysis) |
| `python -m qal.examples.uniformity_distortion_rud.uniformity_good_system_example` | Review the uniformity map and profiles for the built-in flat-field dataset. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `python -m qal.examples.uniformity_distortion_rud.uniformity_poor_system_example` | Review the non-uniform dataset and tuned detection settings. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `python -m qal.examples.uniformity_distortion_rud.distortion_full_fov_example` | Review the distortion map across the field of view. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `python -m qal.examples.uniformity_distortion_rud.distortion_sub_fov_example` | Review the distortion map for a subregion. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `python -m qal.examples.lung_phantom.lung_phantom_example` | Watch registration and review the inclusion metrics. | [Lung phantom analysis](Lung-Phantom-Analysis) |
| `python -m qal.examples.lung_phantom.create_lung_reference` | Use the built-in image pair to generate a reference and inclusion mask. | [Creating a lung reference](Lung-Phantom-Analysis#creating-lung-reference-image) |

## Use your own images and save the results

1. Open the example's `.py` file in a text editor. The module name in the command maps to its file path. For example, `qal.examples.depth_rds.depth_gui_example` is `qal/examples/depth_rds/depth_gui_example.py`.
2. Find `IMAGE_PATH`, or `image_dir` inside `main()` in the RUD scripts. Put the full path in quotes, such as `"/Users/me/Documents/target.tiff"` or `"C:/Users/me/Documents/target.tiff"`. Leave one active assignment per setting. Lines that start with `#` are comments.
3. For RCS or RDS, check the product tag or SKU so the script attaches the correct well labels. For RET, use a matching dark frame or set `DARK_FRAME_PATH = None` for raw light-frame measurements.
4. Save the file and rerun the command. With `SAVE_RESULTS = True`, most examples create a `<name>_results` folder beside the script for built-in samples or beside the input file for an image path. Where available, `SAVE_SOURCE_IMAGES = True` copies the original built-in samples. The RUD scripts have their own output settings described in their sections.
