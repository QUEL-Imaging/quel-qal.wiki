# Jupyter notebook examples

A Jupyter notebook is an `.ipynb` file with instructions, runnable code cells, and results in one place. Start with the lookup notebook to learn the controls, then try a notebook that uses an interactive picker.

## Install JupyterLab in the QUEL-QAL environment

Complete [Getting Started](Getting-Started). With `.venv` active and your terminal in the [repository root](Getting-Started#run-scripts-from-the-repository-root), install and launch JupyterLab.

```text
python -m pip install jupyterlab ipykernel
python -m jupyter lab
```

Keep the terminal open. If your browser does not open automatically, open the local URL printed in the terminal. In the JupyterLab file browser, open `qal/examples/jupyter-notebook` and double-click an example. If you are prompted to choose a kernel, select **Python 3 (ipykernel)**. The kernel is the Python process that runs the notebook.

## Run the notebook one step at a time

1. Read the first instruction, select the first code cell, and press **Shift+Enter**. Work down the page in order. Leave the built-in sample settings active on the first run. Allow about 30 seconds for the first code cell to start and load its libraries. Later runs often start faster.
2. When you reach a selection cell, look for a separate Matplotlib window on the computer running the kernel. The v0.3.0 examples prefer a native window, including when you launch JupyterLab from a browser. The RET notebook explicitly requests one. Make the selection and press **Enter** while the window has focus.
3. Run the next analysis cell only after the selection is confirmed. For RRT, first run the chart-crop cell and then place the markers or draw the lines. For RUD, review the automatically detected wells before proceeding.
4. Run the plotting and save cells. With `SAVE_RESULTS = True`, look for a sample-named folder such as `cn_sample_1_results` alongside the notebook. With a user-supplied input, look beside its file or folder. Check the path printed by the notebook. The lookup notebook uses `target_preset_lookup_results/target_lookup.yaml` by default.
5. If you change the image or mode, restart the kernel and rerun the cells from the top. Close JupyterLab with **Ctrl+C** in the terminal when finished.

<!-- Figure placeholder: native picker beside the notebook's selection and next analysis cells. -->

## Choose a notebook

![JupyterLab showing the QUEL-QAL lookup cell, its depth preset output, and the Python 3 kernel](images/v030-jupyter-preset-lookup.png)

*The executed lookup notebook shows the query and the returned well labels beneath the code cell.*

<table>
<thead><tr><th>Product</th><th>Notebook</th><th>What to do and what to look for</th></tr></thead>
<tbody>
<tr>
<td align="center"><img src="images/product-kit.jpg" alt="" width="52"><br>ICG reference set</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/target_preset_lookup_example.ipynb">Target preset lookup</a></td>
<td>Try the exact depth serial, then use the all-matches cell to compare ICG variants.</td>
</tr>
<tr>
<td align="center"><img src="images/product-rcs.jpg" alt="" width="52"><br>Concentration (RCS)</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/concentration_rcs_gui_example.ipynb">Concentration (RCS)</a></td>
<td>Select the first three wells left to right and confirm. Review the measured regions and concentration curve.</td>
</tr>
<tr>
<td align="center"><img src="images/product-rds.jpg" alt="" width="52"><br>Depth (RDS)</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/depth_rds_gui_example.ipynb">Depth (RDS)</a></td>
<td>Select the first three wells left to right and confirm. Review the measured regions and depth curve.</td>
</tr>
<tr>
<td align="center"><img src="images/product-rrt.jpg" alt="" width="52"><br>Resolution (RRT)</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/resolution_rrt_gui_example.ipynb">Resolution (RRT)</a></td>
<td>Straighten the chart, place the registration markers, and compare line profiles and contrast with the resolution threshold.</td>
</tr>
<tr>
<td align="center"><img src="images/product-ret.jpg" alt="" width="52"><br>Radiometric emitter (RET)</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/radiometric_emitter_ret_gui_example.ipynb">Radiometric emitter (RET)</a></td>
<td>Select one emitter in the light frame and review the ROI, dark-frame baseline, and CNR.</td>
</tr>
<tr>
<td align="center"><img src="images/product-rud.jpg" alt="" width="52"><br>Uniformity and distortion (RUD)</td>
<td><a href="https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/uniformity_distortion_rud_gui_example.ipynb">Uniformity and distortion (RUD)</a></td>
<td>Detect wells in an image folder, inspect the detection overlay, and plot distortion.</td>
</tr>
</tbody>
</table>

The [Python script index](Python-Script-Examples) covers the other examples, including the depth-resolution and lung phantoms. [JupyterLab installation reference](https://jupyterlab.readthedocs.io/en/stable/getting_started/installation.html)

## If the Matplotlib picker window does not open

RRT can return a widget session when a native window is unavailable and the JupyterLab Matplotlib widget is active. Place both markers, click **Confirm** in the widget, then run **Measure contrast**. The released RCS and RDS notebooks expect a finished table from their native picker. If either uses an inline widget instead, click **Confirm** and run the following in a new code cell immediately before the analysis step.

```python
from qal import complete_concentration_grid

wells = complete_concentration_grid(
    image, wells.result, well_ids=well_ids, mode=MODE,
)
```

Run that cell once after confirming the widget. To start a new selection, rerun the picker cell. If the RET notebook cannot open a window, run its [automatic or fixed-coordinate script](Radiometric-Emitter-Target-Analysis#choose-how-to-locate-the-emitter). On Windows and Linux, the native notebook helper can use Tk. Check `python -m tkinter` from your active environment if Tk support is missing.

<!-- Figure placeholder: JupyterLab resolution widget with Confirm and the Measure contrast heading visible. -->

## Connect an existing JupyterLab installation

If you launch JupyterLab from another environment, run both commands in the activated QUEL-QAL `.venv` and select **Python (QUEL-QAL)** in the notebook.

```text
python -m pip install ipykernel
python -m ipykernel install --user --name quel-qal --display-name "Python (QUEL-QAL)"
```

If imports fail, run `import sys; print(sys.executable)` in a notebook cell to see which Python the kernel is using. The path should point inside the repository's `.venv`.
