# Getting started with QUEL-QAL v0.3.0

Install QUEL-QAL from the Python Package Index (PyPI), then try a target lookup. When you're ready to analyze an image, download the example scripts or notebooks and run them in the same Python environment.

## Install from PyPI

### 1. Install Python 3.14

Use Python 3.14 for this walkthrough. The release was tested with Python 3.12–3.14. On Linux, install your distribution's Python 3.14 packages, including its virtual environment package if it is provided separately. [Python downloads](https://www.python.org/downloads/)

### 2. Create and activate a virtual environment

Open **Terminal** on macOS or Linux, or **PowerShell** or **Command Prompt** on Windows. Create a folder to keep the environment and example files together, then enter it.

```text
mkdir quel-qal-work
cd quel-qal-work
```

A virtual environment is a folder that holds the Python packages for this project. Use the commands for your terminal to create and activate the `.venv` environment.

**macOS or Linux**

```bash
python3.14 -m venv .venv
source .venv/bin/activate
```

**Windows PowerShell**

```powershell
py -3.14 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**Windows Command Prompt**

```bat
py -3.14 -m venv .venv
.venv\Scripts\activate.bat
```

If PowerShell blocks activation, open Command Prompt in the same folder and run only the Command Prompt activation line.

### 3. Install QUEL-QAL

Run this command in the same terminal, with `.venv` active. It installs QUEL-QAL and the packages it needs. [QUEL-QAL v0.3.0 on PyPI](https://pypi.org/project/quel-qal/0.3.0/)

```text
python -m pip install quel-qal==0.3.0
```

## Try a target lookup

In the same terminal, look up the example ICG concentration target by its SKU.

```text
python -m qal.util RCS-ICG-ST01-QUEL03
```

On the first run, allow about 30 seconds for QUEL-QAL to start. Later runs often start faster. The output shows the product name and well labels, including the 1000 nM well and the Control. [Target preset lookup](Target-Preset-Lookup)

## Get the example files

Start with one example. The script and notebook guides show where to get the file and how to run it in the same `.venv`.

- [Run a Python script](Python-Script-Examples#run-your-first-image-analysis) to analyze the supplied concentration image from the terminal.
- [Run a Jupyter notebook](Jupyter-Notebook-Examples) to work through the code and view the results cell by cell.

To browse all of the examples, download the ZIP of the `main` branch and extract it into `quel-qal-work`. The ZIP includes sample data and can be large. The extracted folder is named `quel-qal-main`. [Download the main-branch ZIP](https://github.com/QUEL-Imaging/quel-qal/archive/refs/heads/main.zip)

QUEL Imaging supplies full-resolution **16-bit TIFF** sample images for workflows including concentration, depth, and radiometric emitter analysis. With the PyPI install, QUEL-QAL downloads a sample from GitHub to your computer's cache folder when the example first needs it. Later runs reuse the cached file. The first download needs an internet connection. Leave the built-in sample selected for your first run.

### Run scripts from the repository root

Run commands that start with `python qal/examples/` from the **repository root**, the folder that contains `qal` and `requirements.txt`. If you extracted the ZIP into `quel-qal-work`, run this command from `quel-qal-work` with `.venv` active.

```text
cd quel-qal-main
```

If you cloned the repository, the equivalent folder is `quel-qal`. If your terminal is already in `qal/examples`, run `cd ..` twice to reach the repository root before running a script path.

### Install from a GitHub checkout (optional)

Use this path if you want to install or edit the QUEL-QAL source code. Install Git, then run the following from the folder where you want to keep the checkout. [Git installation](https://git-scm.com/install/)

```text
git clone --branch main --single-branch https://github.com/QUEL-Imaging/quel-qal.git
cd quel-qal
```

Inside the cloned `quel-qal` folder, [create and activate a fresh `.venv`](#2-create-and-activate-a-virtual-environment) using the two commands for your terminal. Then install the dependencies and the local package.

```text
python -m pip install -r requirements.txt
python -m pip install -e .
```

The second command is an editable install. It links Python to the source files in this checkout.

#### Download the sample files into the checkout (optional)

If you want to open the original samples directly from `qal/data` or use the checkout offline, install Git LFS and run these commands inside the checkout. The examples can also fetch the images they need through the cache. [Git LFS installation](https://git-lfs.com/)

```text
git lfs install
git lfs pull
```

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The Python command is missing | Reopen your terminal after installing Python. Run `python3.14 --version` on macOS/Linux or `py -3.14 --version` on Windows. |
| Python cannot import `qal` | Activate the `.venv` you installed QUEL-QAL into. Run `python -m pip show quel-qal` in that terminal to check the installation. |
| Python says it can't open a script file | Check that the path starts from your current folder. For commands that start with `python qal/examples/`, use the [repository root](#run-scripts-from-the-repository-root). |
| `requirements.txt` cannot be found during a source install | Change into the cloned `quel-qal` folder before running the install commands. |
| An example reports that it cannot fetch a sample | Check your internet connection and access to GitHub, then retry. |
| A sample in your clone opens as a text pointer | Follow [the Git LFS steps](#download-the-sample-files-into-the-checkout-optional) to open the original image directly. |
| A selection window never appears | Run the script in a graphical desktop session. If you set `MPLBACKEND=Agg`, remove it and relaunch. On Windows and Linux, run `python -m tkinter` to check for Tk. See the [notebook picker notes](Jupyter-Notebook-Examples#if-a-picker-opens-inside-the-notebook) for JupyterLab. |
