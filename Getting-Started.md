# Getting started with QUEL-QAL v0.3.0

These steps take you from a computer with no QUEL-QAL installation to the repository examples. Enter each command in your terminal and wait for it to finish. Use **Terminal** on macOS or Linux, or **PowerShell** on Windows. The **repository root** is the `quel-qal` folder containing `requirements.txt` and the `qal` folder.

## 1. Install the prerequisites

- Install **Python 3.14** for this walkthrough. The release's pinned dependencies were tested with Python 3.12–3.14. The commands explicitly select 3.14 so that a newer system Python does not get picked by accident. On Linux, use your distribution's Python 3.14 packages, including its venv package if provided separately. [Python downloads](https://www.python.org/downloads/)
- Install **Git** and **Git LFS**. Git downloads the repository and Git LFS retrieves the full-size sample files. If your Git installer included Git LFS, the version check below will find it. [Git installation](https://git-scm.com/install/) · [Git LFS installation](https://git-lfs.com/)

Open a new terminal. On macOS/Linux, run `python3.14 --version`. On Windows, run `py -3.14 --version`. Check that the result starts with `Python 3.14`. Then run these commands on either platform.

```text
git --version
git lfs version
```

## 2. Download the v0.3.0 repository and sample files

Go to a folder where you want to keep the project, such as your Documents folder. For example, use `cd ~/Documents` if that folder exists. Run these commands on either platform.

```text
git lfs install
git clone --branch v0.3.0 --single-branch https://github.com/QUEL-Imaging/quel-qal.git
cd quel-qal
git lfs pull
```

Git may report a “detached HEAD” state. This is expected when you check out a release tag. If Git LFS reports a download failure, check your connection and retry `git lfs pull` from inside `quel-qal`. A ZIP download can contain text pointers in place of full-size sample images, so use the clone above for the examples.

## 3. Create and activate a virtual environment

Stay in the repository root. A virtual environment holds this project's Python packages. Create it once and activate it each time you open a new terminal for this project.

**macOS/Linux**

```bash
python3.14 -m venv .venv
source .venv/bin/activate
```

**Windows PowerShell**

```powershell
py -3.14 -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks script activation, open **Command Prompt** in the same repository folder and run `.venv\Scripts\activate.bat`. In PowerShell you can also replace `python` in the remaining commands with `.\.venv\Scripts\python.exe`.

Check which Python will receive the install.

```text
python -c "import sys; print(sys.executable); print(sys.version.split()[0])"
python -m pip --version
```

Both paths should point inside the repository's `.venv` folder.

## 4. Install the dependencies, then install QUEL-QAL from this checkout

With the environment active and the terminal still in `quel-qal`, run these commands one at a time.

```text
python -m pip install -r requirements.txt
python -m pip install -c requirements-constraints.txt -e .
python -m pip check
python -m pip show quel-qal
```

The first command installs the tested dependency versions. In the second command, the dot means “install from the current folder” and `-e` keeps the installation linked to this checkout. `pip check` should report `No broken requirements found.` The package information should show `Version: 0.3.0` and an editable project location pointing at your `quel-qal` folder.

## 5. Run a quick check

```text
python -m qal.examples.general.target_preset_lookup_example --no-save
```

This prints the preset for an example ICG depth target. Next, try the automatic concentration example in [Python scripts](Python-Script-Examples) or install JupyterLab using [Jupyter notebooks](Jupyter-Notebook-Examples).

When you return later, open a terminal, change into `quel-qal`, and repeat only the activation command from step 3. Use `deactivate` when you are finished.

## Troubleshooting

| What you see | What to check |
| --- | --- |
| The Python or Git command is missing | Reopen your terminal after installation and repeat step 1. |
| `requirements.txt` cannot be found | Use `pwd` on macOS/Linux or `Get-Location` in PowerShell to check that you are inside `quel-qal`. |
| Pip reports that it cannot find a wheel or satisfy the pins | Check the interpreter path and version from step 3. If you created the environment with another version, create a fresh one with Python 3.14. |
| A sample image cannot be opened or contains `version https://git-lfs.github.com/spec/v1` | Run `git lfs pull` from the repository root and retry the example. |
| A selection window never appears | Run the GUI script in a graphical desktop session. If you set `MPLBACKEND=Agg`, remove that setting and relaunch. On Windows and Linux, check whether Tk is installed with `python -m tkinter`. See the [notebook picker notes](Jupyter-Notebook-Examples#if-a-picker-opens-inside-the-notebook) for JupyterLab behavior. |

## Installing the library from PyPI

If you only need the installed library, create and activate a separate virtual environment and run `python -m pip install quel-qal==0.3.0`. Use the GitHub walkthrough above for a browsable checkout with the tagged scripts, notebooks, and Git LFS sample files. [QUEL-QAL on PyPI](https://pypi.org/project/quel-qal/0.3.0/)
