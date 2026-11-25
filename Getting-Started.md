# Getting started with QUEL-QAL

Download the QUEL-QAL repository for the example files. Install the library from PyPI into a virtual environment inside that folder. Start with a supplied image, then change the example settings for your own acquisition.

## 1. Get the example files

Install Python 3.14 for this walkthrough. On Linux, install the matching virtual environment package if your distribution provides it separately. [Python downloads](https://www.python.org/downloads/)

Download the ZIP for the repository's `main` branch and extract it. The extracted folder is named `quel-qal-main`. This is the **repository root**, the folder that contains `qal` and `requirements.txt`. The ZIP includes original sample images and can be large. [Download QUEL-QAL](https://github.com/QUEL-Imaging/quel-qal/archive/refs/heads/main.zip)

Open a terminal in `quel-qal-main`. If your terminal is in the folder that contains it, run `cd quel-qal-main`. For a Git clone, use the cloned folder.

## 2. Create and activate a virtual environment

A virtual environment holds the Python packages for this project. Run these commands from the repository root to put it in a folder named `.venv`.

**macOS or Linux**

```bash
python3.14 -m venv .venv
source .venv/bin/activate
```

**Windows**

```text
py -3.14 -m venv .venv
.\.venv\Scripts\activate
```

Look for `(.venv)` at the start of your terminal prompt. If activation fails on Windows, see [troubleshooting](#troubleshooting).

## 3. Install from PyPI

With `.venv` active, run the following. Pip installs the current compatible release of QUEL-QAL and the packages it needs. [QUEL-QAL on PyPI](https://pypi.org/project/quel-qal/)

```text
python -m pip install quel-qal
```

## 4. Run `concentration_automatic_example.py`

Stay in the [repository root](#run-scripts-from-the-repository-root), with `.venv` active.

```text
python qal/examples/concentration_rcs/concentration_automatic_example.py
```

Allow about 30 seconds for the first startup. Later runs often start faster. A first-time image download can add time. Close each plot window after reviewing it so the script can continue. Find the ROI overlay, sensitivity curve, and statistics in `qal/examples/concentration_rcs/concentration_automatic_example_results`.

For your next run, choose a [Python script](Python-Script-Examples), open a [Jupyter notebook](Jupyter-Notebook-Examples), or [look up your target by SKU](Target-Preset-Lookup).

### Run scripts from the repository root

The example commands give a file path starting with `qal/examples/`. Run them from `quel-qal-main` or the equivalent Git checkout folder. If your terminal is already inside `qal/examples`, run `cd ..` twice to get back to the root.

## Sample images and disk cache

The ZIP contains full-resolution **16-bit TIFFs** for workflows such as concentration, depth, and radiometric emitter analysis, alongside other sample data. The PyPI package fetches sample files as needed when you run an example with its default sample setting. It keeps the downloads in a per-user disk cache for subsequent runs. Even with the ZIP extracted, you may see a download when the installed library first fetches a sample. To use a TIFF directly from the ZIP, open the script and set `IMAGE_PATH` to that file. [Use your own images](Python-Script-Examples#use-your-own-images-and-save-the-results)

<details>
<summary>Find or clear the sample cache</summary>

Run this with `.venv` active to print the exact folder:

```text
python -c "from qal.data import get_cache_dir; print(get_cache_dir())"
```

The cache normally starts under one of these locations. QUEL-QAL adds a subfolder for the active data source.

| Operating system | Default cache folder |
| --- | --- |
| macOS | `~/Library/Caches/quel-qal-data` |
| Windows | `%LOCALAPPDATA%\quel-qal-data\quel-qal-data\Cache` |
| Linux | `~/.cache/quel-qal-data`, or `$XDG_CACHE_HOME/quel-qal-data` if set |

Move any results you saved inside the printed folder before clearing it. This command removes that entire cache folder for the active data source.

```text
python -c "from qal.data import clear_cache; clear_cache()"
```

The next example run downloads the samples it needs again. [QUEL-QAL cache functions](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/data/_fetchers.py) · [Pooch cache locations](https://www.fatiando.org/pooch/latest/api/generated/pooch.os_cache.html)

</details>

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The Python command is missing | Reopen the terminal after installing Python. Check with `python3.14 --version` on macOS/Linux or `py -3.14 --version` on Windows. |
| The Windows activation command fails | In PowerShell use `.\.venv\Scripts\Activate.ps1`. In Command Prompt use `.venv\Scripts\activate.bat`. If PowerShell blocks scripts, open Command Prompt in the repository folder and activate there. [Python activation commands](https://docs.python.org/3/library/venv.html#how-venvs-work) |
| Python cannot import `qal` | Activate the environment and run `python -m pip install quel-qal` in that terminal. |
| Python cannot open an example file | Check that the terminal is at the [repository root](#run-scripts-from-the-repository-root). Copy the complete path from the example guide. |
| An example cannot fetch a sample | Check your internet connection and access to GitHub, then try again. |
| A selection window never appears | Run in a graphical desktop session. On Windows and Linux, run `python -m tkinter` to check for Tk. [Notebook picker help](Jupyter-Notebook-Examples#if-the-matplotlib-picker-window-does-not-open) |
