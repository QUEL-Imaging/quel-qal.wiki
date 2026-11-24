# Target preset lookup

<p align="center"><img src="images/product-kit.jpg" alt="QUEL Imaging Base ICG Reference Set showing the concentration, depth, and resolution targets" width="360"></p>

*[Base ICG Reference Set from QUEL Imaging](https://shop.quelimaging.com/products/base-icg-reference-set)*

A preset describes a product variant. It can include the target family, well labels and units, catalog identifiers, fluorophore or wavelength, and status. Use the SKU or serial printed on your unit or paperwork before selecting wells. A serial identifies one unit. A preset supplies the shared analysis metadata for that variant. See the [product suite](Product-Suite) for the supported families.

## Look up a SKU or serial in the terminal

With the [QUEL-QAL environment active](Getting-Started), try these commands from your terminal.

```text
python -m qal.util RCS-ICG-ST01-QUEL03
```

This prints the ICG concentration target's well labels and units. Replace the example SKU with the identifier on your target. Check that the returned labels match before using them for image analysis.

<details>
<summary>Look up a serial, narrow a search, or find multiple matches</summary>

```text
python -m qal.util V3-ICG-ST03-RDS000
python -m qal.util ICG --family depth --all
python -m qal.util RCS-ICG --all
python -m qal.util 630-PW01-RRL001
```

The first command returns the ICG depth preset with 0.5–6.0 mm labels and a Control. The next two show how to narrow a query to a family or list multiple matches. The last shows a custom RET serial with a 630 nm peak and no assigned catalog SKU.

Use the full label if a fragment is ambiguous. A complete identifier that looks valid but is unknown can produce a diagnostic. For older stock, check the returned `status`, notes, and well labels. Legacy OTL38 and Q800 concentration targets can have different concentration series even where their names are related.

</details>

## Save the lookup result

### Run `target_preset_lookup_example.py`

To save a YAML export beside the example script, [download the example files](Getting-Started#1-get-the-example-files) and run these commands from the [repository root](Getting-Started#run-scripts-from-the-repository-root) with `.venv` active.

```text
python qal/examples/general/target_preset_lookup_example.py V3-ICG-ST03-RDS000
python qal/examples/general/target_preset_lookup_example.py RCS-ICG --all --output-dir lookup_results
```

The example writes `target_lookup.yaml` with the query, any diagnostic, and the matched presets. The default folder is `qal/examples/general/target_preset_lookup_example_results/`. [Example YAML export for the depth serial](images/v030-target-lookup.yaml) Pass `--no-save` if you only want to read the terminal output. Use `python -m qal.util` for the family filter.

<!-- Figure placeholder: terminal output for an exact depth serial and an ambiguous concentration fragment. -->

## Use a preset for image analysis

Open the SKU-driven [concentration](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/concentration_rcs/concentration_sku_gui_example.py) or [depth](https://github.com/QUEL-Imaging/quel-qal/blob/main/qal/examples/depth_rds/depth_sku_gui_example.py) script. Set `TARGET_SERIAL` to the SKU or serial when using your own image. Keep the built-in image and its matching identifier together for the first run. Run the matching command from the [repository root](Getting-Started#run-scripts-from-the-repository-root).

```text
python qal/examples/concentration_rcs/concentration_sku_gui_example.py
python qal/examples/depth_rds/depth_sku_gui_example.py
```

Check the printed preset, then follow the [well grid instructions](Interactive-Well-Grids). With saving enabled, `target.yaml` records the query and preset alongside the ROI, statistics, curve, and selection. The notebook for lookup is listed with the [Jupyter notebook examples](Jupyter-Notebook-Examples).

## Use lookup in Python

```python
from qal.util import find_target_presets, lookup_target_preset, target_data_labels

preset = lookup_target_preset("RCS-ICG-ST01-QUEL03")
print(target_data_labels(preset))
depth_matches = find_target_presets("ICG", family="depth")
```

`lookup_target_preset` expects exactly one match. `find_target_presets` returns all matches for a query. [Packaged catalog and identifier fields](https://github.com/QUEL-Imaging/quel-qal/tree/v0.3.0/qal/data/product_presets)
