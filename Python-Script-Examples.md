# Python script examples

A Python script is a `.py` file. [Install QUEL-QAL](Getting-Started), then use the same terminal with your `.venv` active.

## Run your first image analysis

### Run `concentration_automatic_example.py`

Leave the sample settings as provided. With `.venv` active, run the following from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/concentration_rcs/concentration_automatic_example.py
```

The first startup may take about 30 seconds before output appears. Later runs are often faster. If QUEL-QAL needs to download the supplied 16-bit TIFF, the download time also depends on your internet connection. The script detects the wells automatically. Close the plot windows when you finish viewing them so the script can continue.

Open `qal/examples/concentration_rcs/concentration_automatic_example_results` to find the ROI overlay, concentration curve, statistics, and target metadata. [Concentration target analysis](Concentration-Target-Analysis)

## Choose a script

With `.venv` active, enter the examples folder from the [repository root](Getting-Started#run-scripts-from-the-repository-root). Then copy a command from the table.

```text
cd qal/examples
```

<table>
<thead><tr><th>Product</th><th width="34%">Command</th><th>Example Script Use</th><th>Guide</th></tr></thead>
<tbody>
<tr>
<td rowspan="1" align="center"><img src="images/product-kit.jpg" alt="" width="52"><br>Preset lookup</td>
<td><code>python general/<wbr>target_<wbr>preset_<wbr>lookup_<wbr>example.py</code></td>
<td>Look up a preset by SKU or serial.</td>
<td><a href="Target-Preset-Lookup">Preset lookup</a></td>
</tr>
<tr>
<td rowspan="3" align="center"><img src="images/product-rcs.jpg" alt="" width="52"><br>Concentration (RCS)</td>
<td><code>python concentration_<wbr>rcs/<wbr>concentration_<wbr>automatic_<wbr>example.py</code></td>
<td>Detect wells automatically.</td>
<td><a href="Concentration-Target-Analysis">Concentration</a></td>
</tr>
<tr>
<td><code>python concentration_<wbr>rcs/<wbr>concentration_<wbr>gui_<wbr>example.py</code></td>
<td>Place the well grid by hand.</td>
<td><a href="Interactive-Well-Grids">Well picker</a></td>
</tr>
<tr>
<td><code>python concentration_<wbr>rcs/<wbr>concentration_<wbr>sku_<wbr>gui_<wbr>example.py</code></td>
<td>Load a SKU preset and place the grid.</td>
<td><a href="Target-Preset-Lookup#use-a-preset-for-image-analysis">Preset lookup</a></td>
</tr>
<tr>
<td rowspan="3" align="center"><img src="images/product-rds.jpg" alt="" width="52"><br>Depth (RDS)</td>
<td><code>python depth_<wbr>rds/<wbr>depth_<wbr>automatic_<wbr>example.py</code></td>
<td>Detect wells automatically.</td>
<td><a href="Depth-Target-Analysis">Depth</a></td>
</tr>
<tr>
<td><code>python depth_<wbr>rds/<wbr>depth_<wbr>gui_<wbr>example.py</code></td>
<td>Place the well grid by hand.</td>
<td><a href="Interactive-Well-Grids">Well picker</a></td>
</tr>
<tr>
<td><code>python depth_<wbr>rds/<wbr>depth_<wbr>sku_<wbr>gui_<wbr>example.py</code></td>
<td>Load a SKU preset and place the grid.</td>
<td><a href="Target-Preset-Lookup#use-a-preset-for-image-analysis">Preset lookup</a></td>
</tr>
<tr>
<td rowspan="1" align="center"><img src="images/product-rrt.jpg" alt="" width="52"><br>Resolution (RRT)</td>
<td><code>python resolution_<wbr>rrt/<wbr>resolution_<wbr>gui_<wbr>example.py</code></td>
<td>Place two corners and review the live profiles.</td>
<td><a href="Interactive-Resolution-Analysis">Resolution picker</a></td>
</tr>
<tr>
<td rowspan="2" align="center"><img src="images/product-ret.jpg" alt="" width="52"><br>Radiometric emitter (RET)</td>
<td><code>python radiometric_<wbr>emitter_<wbr>ret/<wbr>ret_<wbr>gui_<wbr>example.py</code></td>
<td>Click the emitter center.</td>
<td><a href="Radiometric-Emitter-Target-Analysis">Radiometric emitter</a></td>
</tr>
<tr>
<td><code>python radiometric_<wbr>emitter_<wbr>ret/<wbr>ret_<wbr>light_<wbr>frame_<wbr>automatic_<wbr>analysis_<wbr>example.py</code></td>
<td>Detect the emitter and analyze it with a matched dark frame.</td>
<td><a href="Radiometric-Emitter-Target-Analysis">Radiometric emitter</a></td>
</tr>
<tr>
<td rowspan="1" align="center"><img src="images/product-dr.png" alt="" width="52"><br>Depth-resolution phantom</td>
<td><code>python depth_<wbr>resolution_<wbr>dr/<wbr>depth_<wbr>resolution_<wbr>example.py</code></td>
<td>Select four phantom edges to crop the image.</td>
<td><a href="Depth-Resolution-Phantom-Analysis">Depth-resolution phantom</a></td>
</tr>
<tr>
<td rowspan="4" align="center"><img src="images/product-rud.jpg" alt="" width="52"><br>Uniformity and distortion (RUD)</td>
<td><code>python uniformity_<wbr>distortion_<wbr>rud/<wbr>uniformity_<wbr>good_<wbr>system_<wbr>example.py</code></td>
<td>Review uniformity on the flat-field sample.</td>
<td><a href="Uniformity-and-Distortion-Target-Analysis#uniformity-analysis">Uniformity analysis</a></td>
</tr>
<tr>
<td><code>python uniformity_<wbr>distortion_<wbr>rud/<wbr>uniformity_<wbr>poor_<wbr>system_<wbr>example.py</code></td>
<td>Review a non-uniform sample with tuned settings.</td>
<td><a href="Uniformity-and-Distortion-Target-Analysis#uniformity-analysis">Uniformity analysis</a></td>
</tr>
<tr>
<td><code>python uniformity_<wbr>distortion_<wbr>rud/<wbr>distortion_<wbr>full_<wbr>fov_<wbr>example.py</code></td>
<td>Map distortion across the full field.</td>
<td><a href="Uniformity-and-Distortion-Target-Analysis#distortion-analysis">Distortion analysis</a></td>
</tr>
<tr>
<td><code>python uniformity_<wbr>distortion_<wbr>rud/<wbr>distortion_<wbr>sub_<wbr>fov_<wbr>example.py</code></td>
<td>Map distortion in a subregion.</td>
<td><a href="Uniformity-and-Distortion-Target-Analysis#distortion-analysis">Distortion analysis</a></td>
</tr>
<tr>
<td rowspan="2" align="center"><img src="images/Lung_phantom.png" alt="" width="52"><br>Lung phantom</td>
<td><code>python lung_<wbr>phantom/<wbr>lung_<wbr>phantom_<wbr>example.py</code></td>
<td>Review registration and inclusion metrics.</td>
<td><a href="Lung-Phantom-Analysis">Lung phantom</a></td>
</tr>
<tr>
<td><code>python lung_<wbr>phantom/<wbr>create_<wbr>lung_<wbr>reference.py</code></td>
<td>Generate a reference image and inclusion mask.</td>
<td><a href="Lung-Phantom-Analysis#generate-a-reference-image">Create a reference</a></td>
</tr>
</tbody>
</table>

## Use your own images and save the results

1. Open the example's `.py` file in a text editor or an IDE. For example, the depth picker is `qal/examples/depth_rds/depth_gui_example.py` in the extracted archive or checkout.
2. Find `IMAGE_PATH`, or `image_dir` inside `main()` in the RUD scripts. Put the full path in quotes, such as `"/Users/me/Documents/target.tiff"` or `"C:/Users/me/Documents/target.tiff"`. Leave one active assignment per setting. Lines that start with `#` are comments.
3. For RCS or RDS, check the product tag or SKU so the script attaches the correct well labels. For RET, use a matching dark frame or set `DARK_FRAME_PATH = None` for raw light-frame measurements.
4. Save the file and rerun the command. With `SAVE_RESULTS = True`, most examples create a `<name>_results` folder beside the script for built-in samples or beside the input file for an image path. Where available, `SAVE_SOURCE_IMAGES = True` copies the original built-in samples. The RUD scripts have their own output settings described in their sections.
