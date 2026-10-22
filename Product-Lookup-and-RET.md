# Product lookup and single-emitter RET analysis

Branch preview: `feature/single-well-analysis` at `5db81d4`.
Return to [single-well and grid workflows](Single-Well-and-Grid-Workflows).

## SKU and serial lookup

```python
from qal.util import lookup_target_preset, target_data_labels

preset = lookup_target_preset("RCS-ICG-ST01-QUEL03")
print(target_data_labels(preset))
```

```sh
python -m qal.util RCS-ICG-ST01-QUEL03
python -m qal.util ICG --family depth
python -m qal.util RCS-ICG --all
```

The packaged YAML catalog covers RCS, RDS, RRT, RET, RUD, DR and reference kits.
Lookup considers current and legacy SKUs, serial templates and aliases.
`lookup_target_preset` requires a unique match; `find_target_presets` returns
all matches. Ambiguous abbreviations need a family or a more specific query.
Superseded targets retain their historical labels, which may differ from
the replacement product. Custom concentration targets need nine well IDs
ending in `Control`; custom RET wavelengths can use `build_custom_ret_preset`
or `resolve_ret_preset` from `qal.data._target_presets` (these two helpers are
not exported at the `qal.data` package level on this pushed commit).

## Analyze one previously selected emitter

```python
from qal import RetAnalyzer, select_wells_from_coordinates
from qal.util import load_grayscale_image

signal = load_grayscale_image("signal.tiff")
dark = load_grayscale_image("dark.tiff")
well = select_wells_from_coordinates(
    signal, [(120, 100)], well_ids=["RET"],
    coordinate_mode="manual", manual_roi_diameter=40,
)
result = RetAnalyzer().analyze(signal, well, dark_frame=dark)
print(result.stats_df)
```

The point and diameter are illustrative; set them for your image.
`RetAnalyzer` measures one ROI selected by `WellDetector` or the picker; it
does not find emitters itself. For a desktop picker, use `select_wells_gui`
with `expected_count=1`, then check for cancellation before analyzing.
An automatically refined point searches locally; a manually selected single
point requires an explicit diameter.

`RetAnalysisConfig` defaults to well ID `RET`, an analyzed diameter fraction
of 0.5, and CNR threshold 3.0. Signal and dark frames must have matching shape.
The same ROI location is used in both frames:

```
baseline = mean(signal ROI) - mean(dark ROI)
CNR = baseline / population_std(dark ROI)
```

Zero dark noise produces NaN CNR and a failed threshold. Negative baselines
stay negative even for unsigned input images. Without `dark_frame`, analysis
returns raw signal statistics and location without baselining or CNR.

`analyze_with_pseudo_dark_for_testing` is an explicit, warning-producing test
path labeled `pseudo_dark_test_only`. It is not the production measured-dark
workflow. A Control selected on the signal image is also not a matched dark
frame acquisition.

Examples are in `qal/examples/radiometric_emitter_ret/`. The hard-coded example
image paths require user-supplied files; private RET TIFFs are not in the pushed
branch and are not used by the validation or captures accompanying this guide.
