# Python script examples

A Python script is a `.py` file. [Install QUEL-QAL](Getting-Started#install-from-pypi), then use the same terminal with your `.venv` active.

## Run your first image analysis

On GitHub, use **Download raw file** above the code to save `concentration_automatic_example.py` in `quel-qal-work`, the folder where you created `.venv`. Run the script from that folder. [Concentration example script](https://github.com/QUEL-Imaging/quel-qal/blob/v0.3.0/qal/examples/concentration_rcs/concentration_automatic_example.py)

**If you extracted the full release ZIP**, start in `quel-qal-work` and change into the folder that already contains the script. If you are inside a cloned `quel-qal` folder, start the path at `qal`.

| Terminal | Command |
| --- | --- |
| macOS, Linux, or Windows PowerShell | `cd quel-qal-0.3.0/qal/examples/concentration_rcs` |
| Windows Command Prompt | `cd quel-qal-0.3.0\qal\examples\concentration_rcs` |

Run the automatic concentration example.

```text
python concentration_automatic_example.py
```

On the first run, QUEL-QAL downloads the supplied 16-bit TIFF if it needs a local copy. The script detects the wells automatically. Close the plot windows when you finish viewing them so the script can continue. Open `concentration_automatic_example_results` beside the script to find the ROI overlay, concentration curve, statistics, and target metadata. [Concentration target analysis](Concentration-Target-Analysis)

## Choose a script

To run additional examples, [get the full release](Getting-Started#get-the-example-files). Under `qal/examples`, change into the folder listed for your target. Run the command in that folder with the environment active.

| Folder | Command | What you do | Guide |
| --- | --- | --- | --- |
| `general` | `python target_preset_lookup_example.py` | Supply a SKU or serial as an argument or use the built-in query. | [Target preset lookup](Target-Preset-Lookup) |
| `concentration_rcs` | `python concentration_automatic_example.py` | Let the detector find the wells. | [Concentration target analysis](Concentration-Target-Analysis) |
| `concentration_rcs` | `python concentration_gui_example.py` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `concentration_rcs` | `python concentration_sku_gui_example.py` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `depth_rds` | `python depth_automatic_example.py` | Let the detector find the wells. | [Depth target analysis](Depth-Target-Analysis) |
| `depth_rds` | `python depth_gui_example.py` | Click three top-row well centers in order and confirm. | [Interactive well grids](Interactive-Well-Grids) |
| `depth_rds` | `python depth_sku_gui_example.py` | Check the SKU setting, then select the wells as above. | [Target preset lookup](Target-Preset-Lookup#use-a-preset-for-image-analysis) |
| `resolution_rrt` | `python resolution_gui_example.py` | Place two registration markers and review the live profiles. | [Interactive resolution analysis](Interactive-Resolution-Analysis) |
| `radiometric_emitter_ret` | `python ret_gui_example.py` | Click the center of the emitter on the light frame and confirm. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `radiometric_emitter_ret` | `python ret_light_frame_automatic_analysis_example.py` | Let the detector choose the emitter. The default sample has a matched dark frame. | [Radiometric emitter target analysis](Radiometric-Emitter-Target-Analysis) |
| `depth_resolution_dr` | `python depth_resolution_example.py` | Select four phantom edges and confirm the crop. | [Depth-resolution phantom analysis](Depth-Resolution-Phantom-Analysis) |
| `uniformity_distortion_rud` | `python uniformity_good_system_example.py` | Review the uniformity map and profiles for the built-in flat-field dataset. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `uniformity_distortion_rud` | `python uniformity_poor_system_example.py` | Review the non-uniform dataset and tuned detection settings. | [Uniformity analysis](Uniformity-and-Distortion-Target-Analysis#uniformity-analysis) |
| `uniformity_distortion_rud` | `python distortion_full_fov_example.py` | Review the distortion map across the field of view. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `uniformity_distortion_rud` | `python distortion_sub_fov_example.py` | Review the distortion map for a subregion. | [Distortion analysis](Uniformity-and-Distortion-Target-Analysis#distortion-analysis) |
| `lung_phantom` | `python lung_phantom_example.py` | Watch registration and review the inclusion metrics. | [Lung phantom analysis](Lung-Phantom-Analysis) |
| `lung_phantom` | `python create_lung_reference.py` | Use the built-in image pair to generate a reference and inclusion mask. | [Creating a lung reference](Lung-Phantom-Analysis#creating-lung-reference-image) |

The target guides also show `python -m qal.examples.…` commands. Run those from the top level of the extracted release or checkout, where `requirements.txt` and the `qal` folder are located.

## Use your own images and save the results

1. Open the example's `.py` file in a text editor. For example, the depth picker is `qal/examples/depth_rds/depth_gui_example.py` in the extracted release.
2. Find `IMAGE_PATH`, or `image_dir` inside `main()` in the RUD scripts. Put the full path in quotes, such as `"/Users/me/Documents/target.tiff"` or `"C:/Users/me/Documents/target.tiff"`. Leave one active assignment per setting. Lines that start with `#` are comments.
3. For RCS or RDS, check the product tag or SKU so the script attaches the correct well labels. For RET, use a matching dark frame or set `DARK_FRAME_PATH = None` for raw light-frame measurements.
4. Save the file and rerun the command. With `SAVE_RESULTS = True`, most examples create a `<name>_results` folder beside the script for built-in samples or beside the input file for an image path. Where available, `SAVE_SOURCE_IMAGES = True` copies the original built-in samples. The RUD scripts have their own output settings described in their sections.
