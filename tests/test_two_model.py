"""The two-model table rescores answers itself and refuses a profile whose stored score disagrees."""
import importlib.util
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


def _mod():
    spec = importlib.util.spec_from_file_location("two_model_table", ROOT / "scripts/two_model_table.py")
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def _prof(rows):
    mem = {"ollama_size_mib": 2000, "gpu_used_mib": 2300, "gpu_temp_c": 60}
    return {"per_item": rows, "ollama_version": "x", "started": "t", "on_ac_power": True,
            "summary": {"memory_peak_mib": mem, "gpu_peak_minus_baseline_mib": 2200, "prompt_tokens_median": 10}}


GOLD = {"a": {"concepts": ["us-gaap:Revenues"]}, "b": {"concepts": ["us-gaap:Assets"]}}


def test_summarise_counts_and_latency():
    m = _mod()
    rows = [{"uid": "a", "answer": '{"result": "us-gaap:Revenues"}', "exact": 1.0, "wall_s": 1.0},
            {"uid": "b", "answer": '{"result": "us-gaap:Liabilities"}', "exact": 0.0, "wall_s": 3.0}]
    r = m.summarise(_prof(rows), GOLD)
    assert (r["n"], r["correct"], r["accuracy"]) == (2, 1, 0.5)
    assert r["latency_median_s"] == 2.0
    assert (r["model_mib"], r["gpu_peak_mib"]) == (2000, 2200)


def test_summarise_rejects_mismatched_score():
    m = _mod()
    rows = [{"uid": "a", "answer": '{"result": "us-gaap:Revenues"}', "exact": 0.0, "wall_s": 1.0}]
    with pytest.raises(AssertionError):
        m.summarise(_prof(rows), GOLD)
