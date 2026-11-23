# Jupyter notebook examples

A Jupyter notebook is an `.ipynb` file with instructions, runnable code cells, and results in one place. Start with the lookup notebook to learn the controls, then try a notebook that uses an interactive picker.

## Install JupyterLab in the QUEL-QAL environment

[Install QUEL-QAL](Getting-Started#install-from-pypi). On GitHub, use **Download raw file** above the notebook to save `target_preset_lookup_example.ipynb` in `quel-qal-work`. Start JupyterLab from that folder. [Target preset lookup notebook](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/target_preset_lookup_example.ipynb)

With your `.venv` active, install JupyterLab and its Python kernel.

```text
python -m pip install jupyterlab ipykernel
```

If you [extracted the main-branch ZIP](Getting-Started#get-the-example-files), run `cd quel-qal-main` from `quel-qal-work` before launching JupyterLab. For a clone, launch from the cloned `quel-qal` folder.

```text
python -m jupyter lab
```

Keep the terminal open. If a browser tab does not open automatically, open the local URL printed in the terminal. In the JupyterLab file browser, double-click the notebook you saved. For the ZIP or a clone, open `qal/examples/jupyter-notebook` first. Choose **Python 3 (ipykernel)** when prompted. A kernel is the Python process that runs your cells.

If you use an existing JupyterLab installation, you can register this environment from the activated QUEL-QAL terminal and select **Python (QUEL-QAL v0.3.0)** in the notebook.

```text
python -m ipykernel install --user --name quel-qal-v030 --display-name "Python (QUEL-QAL v0.3.0)"
```

To verify the kernel if imports fail, enter `import sys; print(sys.executable)` in a notebook cell. The path should point inside the `.venv` you created in [Getting started](Getting-Started).

## Run the notebook one step at a time

1. Read the first instruction, select the first code cell, and press **Shift+Enter**. Work down the page in order. Leave the built-in sample settings active on the first run. Allow about 30 seconds for the first code cell to start and load its libraries. Later runs often start faster.
2. When you reach a selection cell, look for a separate Matplotlib window on the computer running the kernel. The v0.3.0 examples prefer a native window, including when you launch JupyterLab from a browser. The RET notebook explicitly requests one. Make the selection and press **Enter** while the window has focus.
3. Run the next analysis cell only after the selection is confirmed. For RRT, first run the chart-crop cell and then place the markers or draw the lines. For RUD, review the automatically detected wells before proceeding.
4. Run the plotting and save cells. With `SAVE_RESULTS = True`, look for a sample-named folder such as `cn_sample_1_results` alongside the notebook. With a user-supplied input, look beside its file or folder. Check the path printed by the notebook. The lookup notebook uses `target_preset_lookup_results/target_lookup.yaml` by default.
5. If you change the image or mode, restart the kernel and rerun the cells from the top. Close JupyterLab with **Ctrl+C** in the terminal when finished.

<!-- Figure placeholder: native picker beside the notebook's selection and next analysis cells. -->

## If a picker opens inside the notebook

RRT can return a widget session when a native window is unavailable and the JupyterLab Matplotlib widget is active. Place both markers, click **Confirm** in the widget, then run **Measure contrast**. The released RCS and RDS notebooks expect a finished table from their native picker. If either uses an inline widget instead, click **Confirm** and run the following in a new code cell immediately before the analysis step.

```python
from qal import complete_concentration_grid

wells = complete_concentration_grid(
    image, wells.result, well_ids=well_ids, mode=MODE,
)
```

Run that cell once after confirming the widget. To start a new selection, rerun the picker cell. If the RET notebook cannot open a window, run its [automatic or fixed-coordinate script](Radiometric-Emitter-Target-Analysis#choose-how-to-locate-the-emitter). On Windows and Linux, the native notebook helper can use Tk. Check `python -m tkinter` from your active environment if Tk support is missing.

<!-- Figure placeholder: JupyterLab resolution widget with Confirm and the Measure contrast heading visible. -->

## Choose a notebook

![JupyterLab showing the QUEL-QAL lookup cell, its depth preset output, and the Python 3 kernel](images/v030-jupyter-preset-lookup.png)

*The executed lookup notebook shows the query and the returned well labels beneath the code cell.*

| Notebook | What to do and what to look for |
| --- | --- |
| [Target preset lookup](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/target_preset_lookup_example.ipynb) | Try the exact depth serial, then use the all-matches cell to compare ICG variants. |
| [Concentration (RCS)](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/concentration_rcs_gui_example.ipynb) | Select the first three wells left to right and confirm. Review the measured regions and concentration curve. |
| [Depth (RDS)](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/depth_rds_gui_example.ipynb) | Select the first three wells left to right and confirm. Review the measured regions and depth curve. |
| [Resolution (RRT)](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/resolution_rrt_gui_example.ipynb) | Straighten the chart, place the registration markers, and compare line profiles and contrast with the resolution threshold. |
| [Radiometric emitter (RET)](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/radiometric_emitter_ret_gui_example.ipynb) | Select one emitter in the light frame and review the ROI, dark-frame baseline, and CNR. |
| [Uniformity and distortion (RUD)](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/jupyter-notebook/uniformity_distortion_rud_gui_example.ipynb) | Detect wells in an image folder, inspect the detection overlay, and plot distortion. |

The [Python script index](Python-Script-Examples) covers the other examples, including the depth-resolution and lung phantoms. [JupyterLab installation reference](https://jupyterlab.readthedocs.io/en/stable/getting_started/installation.html)
