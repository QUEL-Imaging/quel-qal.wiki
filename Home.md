Welcome to the **quel-qal** wiki! This is where you can find detailed descriptions and examples on how to use **quel-qal** to analyze images of your fluorescence targets/phantoms from QUEL Imaging. The contents of this wiki can also be found in the `doc` folder of the main repository. Find more information about QUEL Imaging's fluorescence targets [on our website](https://shop.quelimaging.com/resources/).</br>

**Quel-qal** currently allows analysis of concentration targets, depth targets, resolution targets, uniformity and distortion targets, and our lung phantom. Click on the respective links to the right for documentation of these analysis methods.

## Getting Started
Hopefully you already have **quel-qal** installed, but if not, this guide will help you get started with setting up and using **quel-qal**. Follow the steps below to install directly from PyPI, or clone this repository locally. Conda installation is not currently supported.

### Prerequisites
- **Quel-qal** requires Python version ≥ 3.12.
- It is also recommended (though not required) to set up a separate virtual environment to install to. On your terminal, navigate to the directory where you would like to install the virtual environment. Create and activate a new virtual environment as follows.</br></br>

  On macOS/Linux:
  ```
  python3 -m venv env
  source env/bin/activate
  ```
  On Windows:
  ```
  python -m venv env
  env\Scripts\activate
  ```
  If you will be working in an iPython environment (Jupyter notebook, JupyterLab), create and activate a virtual environment as described above, then do the following to install your virtual environment as a kernel for Jupyter (change `python` to `python3` in the last line accordingly):
  ```
  pip install jupyter
  pip install ipykernel
  python -m ipykernel install --user --name=env --display-name="quel-qal_env"
  ```
  When you launch Jupyter you will see "quel-qal_env" as an option in the available kernels.

### PyPI Installation
You can install **quel-qal** directly from PyPI using:
```
pip install quel-qal
```
This will install **quel-qal** along with all its dependencies.

### GitHub Installation
Alternatively, you can install the repository from GitHub by following these steps:
1. **Clone the repository:**
    ```
    git clone https://github.com/QUEL-Imaging/quel-qal.git
    cd quel-qal
    ```
2. **Set up a virtual environment (optional):**</br>
    Create and activate a virtual environment as described above.
3. **Install dependencies:**</br>
    You can install the required dependencies using `pip`:
    ```
    pip install -r requirements.txt
    ```
4. **Install quel-qal:**</br>
    ```
    pip install -e .
    ```


## Branch preview: single-well and grid analysis

[Explore the new workflows](Single-Well-and-Grid-Workflows), including interactive RCS/RDS well grids, RRT live profiles, product lookup and RET analysis. These pages document `feature/single-well-analysis` at `5db81d4`; the feature has not yet been merged into `dev`. The guides include GUI-only PNGs and scripted animated captures using synthetic data and the packaged USAF template.
