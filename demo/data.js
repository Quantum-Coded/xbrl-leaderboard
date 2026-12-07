window.DEMO_DATA = {
 "task": {
  "name": "Concept linking (FinCL)",
  "source": "FinTagging public release (GitHub subset)",
  "released": 500,
  "after_dedup": 491,
  "scored": 484,
  "excluded_conflicts": 7,
  "table_rows": 451,
  "taxonomy_concepts": 17388,
  "metric": "Exact match on the US-GAAP concept (concept_exact@v1)",
  "ci": "95% bootstrap over items (2,000 resamples, seed 0)",
  "decoding": "greedy, 4-bit GGUF via Ollama, seed 0",
  "candidates": 100
 },
 "models": [
  {
   "key": "qwen2.5-1.5b",
   "name": "Qwen2.5-1.5B",
   "params_b": 1.5
  },
  {
   "key": "gemma2-2b",
   "name": "Gemma-2-2B",
   "params_b": 2.6
  },
  {
   "key": "qwen2.5-3b",
   "name": "Qwen2.5-3B",
   "params_b": 3.1
  },
  {
   "key": "llama3.2-3b",
   "name": "Llama-3.2-3B",
   "params_b": 3.2
  },
  {
   "key": "qwen2.5-7b",
   "name": "Qwen2.5-7B",
   "params_b": 7.6
  },
  {
   "key": "mistral-7b",
   "name": "Mistral-7B",
   "params_b": 7.2
  },
  {
   "key": "llama3.1-8b",
   "name": "Llama-3.1-8B",
   "params_b": 8.0
  }
 ],
 "conditions": [
  {
   "key": "closed",
   "label": "No tools",
   "short": "No tools",
   "oracle": false
  },
  {
   "key": "tools_noorac",
   "label": "Tag search, no type",
   "short": "Search",
   "oracle": false
  },
  {
   "key": "tools_numeric",
   "label": "Tag search, numeric types only",
   "short": "Search + numeric",
   "oracle": false
  },
  {
   "key": "tools",
   "label": "Tag search, given item type (oracle diagnostic)",
   "short": "Search + oracle type",
   "oracle": true
  }
 ],
 "runs": [
  {
   "machine": "windows",
   "run": "qwen2.5-1.5b__concept_tagging__closed__s0",
   "model_key": "qwen2.5-1.5b",
   "model": "Qwen2.5-1.5B",
   "model_tag": "ollama:qwen2.5:1.5b",
   "model_digest": "65ec06548149",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 8,
   "accuracy": 1.7,
   "ci95": [
    0.6,
    2.9
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "qwen2.5-1.5b__concept_tagging__tools_noorac__s0",
   "model_key": "qwen2.5-1.5b",
   "model": "Qwen2.5-1.5B",
   "model_tag": "ollama:qwen2.5:1.5b",
   "model_digest": "65ec06548149",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 39,
   "accuracy": 8.1,
   "ci95": [
    5.8,
    10.5
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 39,
   "selected_if_covered": 29.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "qwen2.5-1.5b__concept_tagging__tools_numeric__s0",
   "model_key": "qwen2.5-1.5b",
   "model": "Qwen2.5-1.5B",
   "model_tag": "ollama:qwen2.5:1.5b",
   "model_digest": "65ec06548149",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 44,
   "accuracy": 9.1,
   "ci95": [
    6.6,
    11.8
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 44,
   "selected_if_covered": 29.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "qwen2.5-1.5b__concept_tagging__tools__s0",
   "model_key": "qwen2.5-1.5b",
   "model": "Qwen2.5-1.5B",
   "model_tag": "ollama:qwen2.5:1.5b",
   "model_digest": "65ec06548149",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 47,
   "accuracy": 9.7,
   "ci95": [
    7.2,
    12.4
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 47,
   "selected_if_covered": 27.5,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "gemma2-2b__concept_tagging__closed__s0",
   "model_key": "gemma2-2b",
   "model": "Gemma-2-2B",
   "model_tag": "ollama:gemma2:2b",
   "model_digest": "8ccf136fdd52",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 3,
   "accuracy": 0.6,
   "ci95": [
    0.0,
    1.4
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "gemma2-2b__concept_tagging__tools_noorac__s0",
   "model_key": "gemma2-2b",
   "model": "Gemma-2-2B",
   "model_tag": "ollama:gemma2:2b",
   "model_digest": "8ccf136fdd52",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 43,
   "accuracy": 8.9,
   "ci95": [
    6.4,
    11.6
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 43,
   "selected_if_covered": 32.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "gemma2-2b__concept_tagging__tools_numeric__s0",
   "model_key": "gemma2-2b",
   "model": "Gemma-2-2B",
   "model_tag": "ollama:gemma2:2b",
   "model_digest": "8ccf136fdd52",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 39,
   "accuracy": 8.1,
   "ci95": [
    5.6,
    10.5
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 39,
   "selected_if_covered": 25.8,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "gemma2-2b__concept_tagging__tools__s0",
   "model_key": "gemma2-2b",
   "model": "Gemma-2-2B",
   "model_tag": "ollama:gemma2:2b",
   "model_digest": "8ccf136fdd52",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 43,
   "accuracy": 8.9,
   "ci95": [
    6.4,
    11.6
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 43,
   "selected_if_covered": 25.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "qwen2.5-3b__concept_tagging__closed__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": null,
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 5,
   "accuracy": 1.0,
   "ci95": [
    0.2,
    2.1
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "qwen2.5-3b__concept_tagging__tools_noorac__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 50,
   "accuracy": 10.3,
   "ci95": [
    7.6,
    13.2
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 49,
   "selected_if_covered": 36.6,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "qwen2.5-3b__concept_tagging__tools_numeric__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 57,
   "accuracy": 11.8,
   "ci95": [
    8.9,
    14.7
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 56,
   "selected_if_covered": 37.1,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "qwen2.5-3b__concept_tagging__tools__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.15",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 59,
   "accuracy": 12.2,
   "ci95": [
    9.3,
    15.3
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 58,
   "selected_if_covered": 33.9,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "llama3.2-3b__concept_tagging__closed__s0",
   "model_key": "llama3.2-3b",
   "model": "Llama-3.2-3B",
   "model_tag": "ollama:llama3.2:3b",
   "model_digest": "a80c4f17acd5",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 3,
   "accuracy": 0.6,
   "ci95": [
    0.0,
    1.4
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "llama3.2-3b__concept_tagging__tools_noorac__s0",
   "model_key": "llama3.2-3b",
   "model": "Llama-3.2-3B",
   "model_tag": "ollama:llama3.2:3b",
   "model_digest": "a80c4f17acd5",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 44,
   "accuracy": 9.1,
   "ci95": [
    6.6,
    11.8
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 44,
   "selected_if_covered": 32.8,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "llama3.2-3b__concept_tagging__tools_numeric__s0",
   "model_key": "llama3.2-3b",
   "model": "Llama-3.2-3B",
   "model_tag": "ollama:llama3.2:3b",
   "model_digest": "a80c4f17acd5",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 52,
   "accuracy": 10.7,
   "ci95": [
    8.1,
    13.6
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 51,
   "selected_if_covered": 33.8,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "llama3.2-3b__concept_tagging__tools__s0",
   "model_key": "llama3.2-3b",
   "model": "Llama-3.2-3B",
   "model_tag": "ollama:llama3.2:3b",
   "model_digest": "a80c4f17acd5",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 56,
   "accuracy": 11.6,
   "ci95": [
    8.9,
    14.5
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 55,
   "selected_if_covered": 32.2,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "qwen2.5-7b__concept_tagging__closed__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": null,
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 6,
   "accuracy": 1.2,
   "ci95": [
    0.4,
    2.3
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "qwen2.5-7b__concept_tagging__tools_noorac__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 61,
   "accuracy": 12.6,
   "ci95": [
    9.7,
    15.7
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 60,
   "selected_if_covered": 44.8,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "qwen2.5-7b__concept_tagging__tools_numeric__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 71,
   "accuracy": 14.7,
   "ci95": [
    11.6,
    18.0
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 71,
   "selected_if_covered": 47.0,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "qwen2.5-7b__concept_tagging__tools__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.15",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 75,
   "accuracy": 15.5,
   "ci95": [
    12.2,
    18.8
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 75,
   "selected_if_covered": 43.9,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "mistral-7b__concept_tagging__closed__s0",
   "model_key": "mistral-7b",
   "model": "Mistral-7B",
   "model_tag": "ollama:mistral:7b",
   "model_digest": "6577803aa9a0",
   "runtime": null,
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 0,
   "accuracy": 0.0,
   "ci95": [
    0.0,
    0.0
   ],
   "parsed": 480,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "mistral-7b__concept_tagging__tools_noorac__s0",
   "model_key": "mistral-7b",
   "model": "Mistral-7B",
   "model_tag": "ollama:mistral:7b",
   "model_digest": "6577803aa9a0",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 46,
   "accuracy": 9.5,
   "ci95": [
    7.0,
    12.2
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 46,
   "selected_if_covered": 34.3,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "mistral-7b__concept_tagging__tools_numeric__s0",
   "model_key": "mistral-7b",
   "model": "Mistral-7B",
   "model_tag": "ollama:mistral:7b",
   "model_digest": "6577803aa9a0",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 44,
   "accuracy": 9.1,
   "ci95": [
    6.6,
    11.6
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 44,
   "selected_if_covered": 29.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "mistral-7b__concept_tagging__tools__s0",
   "model_key": "mistral-7b",
   "model": "Mistral-7B",
   "model_tag": "ollama:mistral:7b",
   "model_digest": "6577803aa9a0",
   "runtime": "ollama 0.40.15",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 55,
   "accuracy": 11.4,
   "ci95": [
    8.5,
    14.3
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 55,
   "selected_if_covered": 32.2,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "llama3.1-8b__concept_tagging__closed__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": null,
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 8,
   "accuracy": 1.7,
   "ci95": [
    0.6,
    2.9
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "windows",
   "run": "llama3.1-8b__concept_tagging__tools_noorac__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 58,
   "accuracy": 12.0,
   "ci95": [
    9.1,
    14.9
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 57,
   "selected_if_covered": 42.5,
   "correct_outside_candidates": 1
  },
  {
   "machine": "windows",
   "run": "llama3.1-8b__concept_tagging__tools_numeric__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.16",
   "condition": "tools_numeric",
   "condition_label": "Tag search, numeric types only",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 65,
   "accuracy": 13.4,
   "ci95": [
    10.5,
    16.5
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 31.2,
   "covered_items": 151,
   "selected_covered_items": 65,
   "selected_if_covered": 43.0,
   "correct_outside_candidates": 0
  },
  {
   "machine": "windows",
   "run": "llama3.1-8b__concept_tagging__tools__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.15",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 75,
   "accuracy": 15.5,
   "ci95": [
    12.4,
    19.0
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 75,
   "selected_if_covered": 43.9,
   "correct_outside_candidates": 0
  }
 ],
 "mac_runs": [
  {
   "machine": "mac",
   "run": "qwen2.5-3b__concept_tagging__closed__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 5,
   "accuracy": 1.0,
   "ci95": [
    0.2,
    2.1
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "mac",
   "run": "qwen2.5-3b__concept_tagging__tools_noorac__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 47,
   "accuracy": 9.7,
   "ci95": [
    7.2,
    12.4
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 46,
   "selected_if_covered": 34.3,
   "correct_outside_candidates": 1
  },
  {
   "machine": "mac",
   "run": "qwen2.5-3b__concept_tagging__tools__s0",
   "model_key": "qwen2.5-3b",
   "model": "Qwen2.5-3B",
   "model_tag": "ollama:qwen2.5:3b",
   "model_digest": "357c53fb659c",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 57,
   "accuracy": 11.8,
   "ci95": [
    8.9,
    14.9
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 56,
   "selected_if_covered": 32.7,
   "correct_outside_candidates": 1
  },
  {
   "machine": "mac",
   "run": "qwen2.5-7b__concept_tagging__closed__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 7,
   "accuracy": 1.4,
   "ci95": [
    0.4,
    2.7
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "mac",
   "run": "qwen2.5-7b__concept_tagging__tools_noorac__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 62,
   "accuracy": 12.8,
   "ci95": [
    9.9,
    15.9
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 61,
   "selected_if_covered": 45.5,
   "correct_outside_candidates": 1
  },
  {
   "machine": "mac",
   "run": "qwen2.5-7b__concept_tagging__tools__s0",
   "model_key": "qwen2.5-7b",
   "model": "Qwen2.5-7B",
   "model_tag": "ollama:qwen2.5:7b",
   "model_digest": "845dbda0ea48",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 72,
   "accuracy": 14.9,
   "ci95": [
    11.8,
    18.2
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 72,
   "selected_if_covered": 42.1,
   "correct_outside_candidates": 0
  },
  {
   "machine": "mac",
   "run": "llama3.1-8b__concept_tagging__closed__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.16",
   "condition": "closed",
   "condition_label": "No tools",
   "tools": false,
   "oracle": false,
   "n": 484,
   "correct": 7,
   "accuracy": 1.4,
   "ci95": [
    0.4,
    2.7
   ],
   "parsed": 483,
   "status": {
    "ok": 484
   }
  },
  {
   "machine": "mac",
   "run": "llama3.1-8b__concept_tagging__tools_noorac__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.16",
   "condition": "tools_noorac",
   "condition_label": "Tag search, no type",
   "tools": true,
   "oracle": false,
   "n": 484,
   "correct": 57,
   "accuracy": 11.8,
   "ci95": [
    9.1,
    14.7
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 27.7,
   "covered_items": 134,
   "selected_covered_items": 56,
   "selected_if_covered": 41.8,
   "correct_outside_candidates": 1
  },
  {
   "machine": "mac",
   "run": "llama3.1-8b__concept_tagging__tools__s0",
   "model_key": "llama3.1-8b",
   "model": "Llama-3.1-8B",
   "model_tag": "ollama:llama3.1:8b",
   "model_digest": "46e0c10c039e",
   "runtime": "ollama 0.40.16",
   "condition": "tools",
   "condition_label": "Tag search, given item type (oracle diagnostic)",
   "tools": true,
   "oracle": true,
   "n": 484,
   "correct": 71,
   "accuracy": 14.7,
   "ci95": [
    11.6,
    18.0
   ],
   "parsed": 484,
   "status": {
    "ok": 484
   },
   "coverage": 35.3,
   "covered_items": 171,
   "selected_covered_items": 71,
   "selected_if_covered": 41.5,
   "correct_outside_candidates": 0
  }
 ],
 "cost": {
  "windows": {
   "machine": {
    "name": "rtx-4050-laptop-gpu",
    "hardware": "NVIDIA GeForce RTX 4050 Laptop GPU",
    "chip": "13th Gen Intel(R) Core(TM) i5-13420H",
    "ram_gb": 15.6,
    "os": "Windows",
    "ollama": "0.40.16"
   },
   "rows": [
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.21,
     "latency_p90_s": 0.24,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": 1224,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 0.53,
     "latency_p90_s": 0.59,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": 1224,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 0.53,
     "latency_p90_s": 0.63,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": 1224,
     "process_peak_mib": null
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.31,
     "latency_p90_s": 0.34,
     "prompt_tokens_median": 126,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": 2156,
     "process_peak_mib": null
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 0.9,
     "latency_p90_s": 1.13,
     "prompt_tokens_median": 1873,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": 2152,
     "process_peak_mib": null
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 0.92,
     "latency_p90_s": 1.15,
     "prompt_tokens_median": 1809,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": 2150,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.28,
     "latency_p90_s": 0.39,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": 2172,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 0.79,
     "latency_p90_s": 0.95,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": 2172,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 0.85,
     "latency_p90_s": 1.03,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": 2172,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.26,
     "latency_p90_s": 0.32,
     "prompt_tokens_median": 129,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": 2546,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 0.88,
     "latency_p90_s": 1.11,
     "prompt_tokens_median": 1812,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": 2546,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 0.93,
     "latency_p90_s": 1.15,
     "prompt_tokens_median": 1947,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": 2546,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.44,
     "latency_p90_s": 0.6,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": 4648,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 1.57,
     "latency_p90_s": 1.88,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": 4648,
     "process_peak_mib": null
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 1.6,
     "latency_p90_s": 1.94,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": 4648,
     "process_peak_mib": null
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.52,
     "latency_p90_s": 0.74,
     "prompt_tokens_median": 131,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": 4838,
     "process_peak_mib": null
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 2.12,
     "latency_p90_s": 3.16,
     "prompt_tokens_median": 2161,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": 4838,
     "process_peak_mib": null
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 2.14,
     "latency_p90_s": 2.87,
     "prompt_tokens_median": 2278,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": 4838,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.66,
     "latency_p90_s": 0.73,
     "prompt_tokens_median": 114,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": 5144,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 1.82,
     "latency_p90_s": 2.42,
     "prompt_tokens_median": 1797,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": 5144,
     "process_peak_mib": null
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 1.96,
     "latency_p90_s": 2.31,
     "prompt_tokens_median": 1932,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": 5144,
     "process_peak_mib": null
    }
   ]
  },
  "mac": {
   "machine": {
    "name": "m4",
    "hardware": "Apple M4",
    "chip": "Apple M4",
    "ram_gb": 16.0,
    "os": "macOS",
    "ollama": "0.40.16"
   },
   "rows": [
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.33,
     "latency_p90_s": 0.41,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": null,
     "process_peak_mib": 1296
    },
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 4.35,
     "latency_p90_s": 5.36,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": null,
     "process_peak_mib": 2176
    },
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 4.4,
     "latency_p90_s": 5.65,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 1115,
     "on_gpu_mib": 1115,
     "gpu_peak_mib": null,
     "process_peak_mib": 1508
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.91,
     "latency_p90_s": 1.21,
     "prompt_tokens_median": 126,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": null,
     "process_peak_mib": 3010
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 6.17,
     "latency_p90_s": 8.32,
     "prompt_tokens_median": 1873,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": null,
     "process_peak_mib": 3103
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 6.53,
     "latency_p90_s": 8.16,
     "prompt_tokens_median": 1809,
     "model_loaded_mib": 1836,
     "on_gpu_mib": 1836,
     "gpu_peak_mib": null,
     "process_peak_mib": 3863
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 1.04,
     "latency_p90_s": 1.48,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": null,
     "process_peak_mib": 2363
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 8.53,
     "latency_p90_s": 10.85,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": null,
     "process_peak_mib": 6932
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 9.06,
     "latency_p90_s": 12.17,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 2063,
     "on_gpu_mib": 2063,
     "gpu_peak_mib": null,
     "process_peak_mib": 6871
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 0.67,
     "latency_p90_s": 0.88,
     "prompt_tokens_median": 129,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": null,
     "process_peak_mib": 3039
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 8.42,
     "latency_p90_s": 12.89,
     "prompt_tokens_median": 1812,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": null,
     "process_peak_mib": 3883
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 8.79,
     "latency_p90_s": 12.06,
     "prompt_tokens_median": 1947,
     "model_loaded_mib": 2442,
     "on_gpu_mib": 2442,
     "gpu_peak_mib": null,
     "process_peak_mib": 6056
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 1.52,
     "latency_p90_s": 2.35,
     "prompt_tokens_median": 143,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": null,
     "process_peak_mib": 4965
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 17.43,
     "latency_p90_s": 21.7,
     "prompt_tokens_median": 2073,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": null,
     "process_peak_mib": 5027
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 15.65,
     "latency_p90_s": 19.52,
     "prompt_tokens_median": 1963,
     "model_loaded_mib": 4535,
     "on_gpu_mib": 4535,
     "gpu_peak_mib": null,
     "process_peak_mib": 3572
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 2.4,
     "latency_p90_s": 4.08,
     "prompt_tokens_median": 131,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": null,
     "process_peak_mib": 5360
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 25.93,
     "latency_p90_s": 34.54,
     "prompt_tokens_median": 2161,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": null,
     "process_peak_mib": 5768
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 28.44,
     "latency_p90_s": 35.31,
     "prompt_tokens_median": 2278,
     "model_loaded_mib": 4729,
     "on_gpu_mib": 4729,
     "gpu_peak_mib": null,
     "process_peak_mib": 5692
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "closed",
     "n": 100,
     "latency_median_s": 1.5,
     "latency_p90_s": 1.88,
     "prompt_tokens_median": 114,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": null,
     "process_peak_mib": 5663
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "tools_noorac",
     "n": 100,
     "latency_median_s": 20.51,
     "latency_p90_s": 27.84,
     "prompt_tokens_median": 1797,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": null,
     "process_peak_mib": 6610
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "condition": "tools",
     "n": 100,
     "latency_median_s": 21.87,
     "latency_p90_s": 28.14,
     "prompt_tokens_median": 1932,
     "model_loaded_mib": 5035,
     "on_gpu_mib": 5035,
     "gpu_peak_mib": null,
     "process_peak_mib": 6022
    }
   ]
  }
 },
 "calc": {
  "name": "Financial calculation (XBRL-Agent formulas)",
  "items": 1000,
  "cost": {
   "rows": [
    {
     "model_key": "qwen2.5-1.5b",
     "model": "Qwen2.5-1.5B",
     "n": 100,
     "latency_closed_s": 0.63,
     "latency_tools_s": 0.21,
     "model_loaded_mib": 1057,
     "gpu_peak_mib": 1163,
     "paused": false
    },
    {
     "model_key": "gemma2-2b",
     "model": "Gemma-2-2B",
     "n": 100,
     "latency_closed_s": 1.62,
     "latency_tools_s": 0.37,
     "model_loaded_mib": 1728,
     "gpu_peak_mib": 1943,
     "paused": false
    },
    {
     "model_key": "qwen2.5-3b",
     "model": "Qwen2.5-3B",
     "n": 100,
     "latency_closed_s": 2.34,
     "latency_tools_s": 0.34,
     "model_loaded_mib": 1989,
     "gpu_peak_mib": 2095,
     "paused": false
    },
    {
     "model_key": "llama3.2-3b",
     "model": "Llama-3.2-3B",
     "n": 100,
     "latency_closed_s": 1.35,
     "latency_tools_s": 0.25,
     "model_loaded_mib": 2216,
     "gpu_peak_mib": 2319,
     "paused": false
    },
    {
     "model_key": "qwen2.5-7b",
     "model": "Qwen2.5-7B",
     "n": 100,
     "latency_closed_s": 2.41,
     "latency_tools_s": 0.63,
     "model_loaded_mib": 4421,
     "gpu_peak_mib": 4529,
     "paused": true
    },
    {
     "model_key": "mistral-7b",
     "model": "Mistral-7B",
     "n": 100,
     "latency_closed_s": 4.35,
     "latency_tools_s": 1.55,
     "model_loaded_mib": 4471,
     "gpu_peak_mib": 4579,
     "paused": true
    },
    {
     "model_key": "llama3.1-8b",
     "model": "Llama-3.1-8B",
     "n": 100,
     "latency_closed_s": 1.71,
     "latency_tools_s": 0.51,
     "model_loaded_mib": 4777,
     "gpu_peak_mib": 4885,
     "paused": true
    }
   ]
  },
  "formulas": 50,
  "metric": "A number in the final part of the answer is within 1% of the correct value (numeric_match@v1)",
  "runs": [
   {
    "run": "qwen2.5-1.5b__financial_calc__closed__s0",
    "model": "Qwen2.5-1.5B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 669,
    "accuracy": 66.9,
    "ci95": [
     64.0,
     69.7
    ],
    "runtime": "ollama 0.40.16"
   },
   {
    "run": "qwen2.5-1.5b__financial_calc__tools__s0",
    "model": "Qwen2.5-1.5B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 301,
    "accuracy": 30.1,
    "ci95": [
     27.3,
     33.0
    ],
    "runtime": "ollama 0.40.16",
    "formula_found": 844
   },
   {
    "run": "gemma2-2b__financial_calc__closed__s0",
    "model": "Gemma-2-2B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 382,
    "accuracy": 38.2,
    "ci95": [
     35.2,
     41.2
    ],
    "runtime": "ollama 0.40.16"
   },
   {
    "run": "gemma2-2b__financial_calc__tools__s0",
    "model": "Gemma-2-2B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 597,
    "accuracy": 59.7,
    "ci95": [
     56.8,
     62.8
    ],
    "runtime": "ollama 0.40.16",
    "formula_found": 844
   },
   {
    "run": "qwen2.5-3b__financial_calc__closed__s0",
    "model": "Qwen2.5-3B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 603,
    "accuracy": 60.3,
    "ci95": [
     57.3,
     63.3
    ],
    "runtime": "ollama 0.40.15"
   },
   {
    "run": "qwen2.5-3b__financial_calc__tools__s0",
    "model": "Qwen2.5-3B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 561,
    "accuracy": 56.1,
    "ci95": [
     53.0,
     59.3
    ],
    "runtime": "ollama 0.40.15",
    "formula_found": 844
   },
   {
    "run": "llama3.2-3b__financial_calc__closed__s0",
    "model": "Llama-3.2-3B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 553,
    "accuracy": 55.3,
    "ci95": [
     52.3,
     58.4
    ],
    "runtime": "ollama 0.40.16"
   },
   {
    "run": "llama3.2-3b__financial_calc__tools__s0",
    "model": "Llama-3.2-3B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 668,
    "accuracy": 66.8,
    "ci95": [
     63.8,
     69.9
    ],
    "runtime": "ollama 0.40.16",
    "formula_found": 844
   },
   {
    "run": "qwen2.5-7b__financial_calc__closed__s0",
    "model": "Qwen2.5-7B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 657,
    "accuracy": 65.7,
    "ci95": [
     62.8,
     68.5
    ],
    "runtime": "ollama 0.40.16"
   },
   {
    "run": "qwen2.5-7b__financial_calc__tools__s0",
    "model": "Qwen2.5-7B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 764,
    "accuracy": 76.4,
    "ci95": [
     73.8,
     79.1
    ],
    "runtime": "ollama 0.40.16",
    "formula_found": 844
   },
   {
    "run": "mistral-7b__financial_calc__closed__s0",
    "model": "Mistral-7B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 555,
    "accuracy": 55.5,
    "ci95": [
     52.6,
     58.6
    ],
    "runtime": "ollama 0.40.16"
   },
   {
    "run": "mistral-7b__financial_calc__tools__s0",
    "model": "Mistral-7B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 496,
    "accuracy": 49.6,
    "ci95": [
     46.5,
     52.7
    ],
    "runtime": "ollama 0.40.17",
    "formula_found": 844
   },
   {
    "run": "llama3.1-8b__financial_calc__closed__s0",
    "model": "Llama-3.1-8B",
    "condition": "closed",
    "condition_label": "No tools",
    "n": 1000,
    "correct": 603,
    "accuracy": 60.3,
    "ci95": [
     57.4,
     63.3
    ],
    "runtime": "ollama 0.40.15"
   },
   {
    "run": "llama3.1-8b__financial_calc__tools__s0",
    "model": "Llama-3.1-8B",
    "condition": "tools",
    "condition_label": "Formula lookup + calculator",
    "n": 1000,
    "correct": 732,
    "accuracy": 73.2,
    "ci95": [
     70.4,
     75.9
    ],
    "runtime": "ollama 0.40.16",
    "formula_found": 844
   }
  ]
 },
 "paired_search_minus_closed": {
  "Qwen2.5-1.5B": {
   "diff": 6.4,
   "ci95": [
    3.9,
    9.1
   ]
  },
  "Gemma-2-2B": {
   "diff": 8.3,
   "ci95": [
    6.0,
    10.7
   ]
  },
  "Qwen2.5-3B": {
   "diff": 9.3,
   "ci95": [
    6.6,
    12.2
   ]
  },
  "Llama-3.2-3B": {
   "diff": 8.5,
   "ci95": [
    6.2,
    11.0
   ]
  },
  "Qwen2.5-7B": {
   "diff": 11.4,
   "ci95": [
    8.5,
    14.3
   ]
  },
  "Mistral-7B": {
   "diff": 9.5,
   "ci95": [
    7.0,
    12.2
   ]
  },
  "Llama-3.1-8B": {
   "diff": 10.3,
   "ci95": [
    7.6,
    13.2
   ]
  }
 },
 "examples": [
  {
   "uid": "fintagging:fincl_subset:test:10",
   "row": "Net Income | 614.2 | 614.2",
   "value": "614.2",
   "type": "monetaryItemType",
   "gold": "us-gaap:NetIncomeLoss",
   "pred": "us-gaap:NetIncomeLoss",
   "verdict": "pass",
   "why": "Exact match with the gold US-GAAP concept."
  },
  {
   "uid": "fintagging:fincl_subset:test:1",
   "row": "Amortization of net losses and settlement losses included in net periodic pension cost | 2 | 1 | 2",
   "value": "2",
   "type": "monetaryItemType",
   "gold": "us-gaap:OtherComprehensiveIncomeLossAmortizationAdjustmentFromAOCIPensionAndOtherPostretirementBenefitPlansForNetPriorServiceCostCreditBeforeTax",
   "pred": "us-gaap:DefinedBenefitPlanNetPeriodicBenefitCost",
   "verdict": "fail",
   "why": "The gold concept was in the 100 candidates, but the model chose a different one."
  }
 ],
 "two_model": {
  "rows": [
   {
    "model_key": "qwen2.5-3b",
    "model": "Qwen2.5-3B",
    "condition": "closed",
    "setting": "No tools",
    "n": 484,
    "correct": 5,
    "accuracy": 1.0,
    "ci95": [
     0.2,
     2.1
    ],
    "latency_median_s": 0.27,
    "model_loaded_mib": 2063,
    "gpu_peak_mib": 2164,
    "ollama": "0.40.21",
    "pause_every": 10,
    "same_concept_as_earlier": 390,
    "earlier_correct": 5
   },
   {
    "model_key": "qwen2.5-3b",
    "model": "Qwen2.5-3B",
    "condition": "tools_noorac",
    "setting": "Search",
    "n": 484,
    "correct": 48,
    "accuracy": 9.9,
    "ci95": [
     7.4,
     12.6
    ],
    "latency_median_s": 0.77,
    "model_loaded_mib": 2063,
    "gpu_peak_mib": 2164,
    "ollama": "0.40.21",
    "pause_every": 10,
    "same_concept_as_earlier": 414,
    "earlier_correct": 50,
    "covered_items": 134,
    "selected_covered_items": 47
   },
   {
    "model_key": "qwen2.5-7b",
    "model": "Qwen2.5-7B",
    "condition": "closed",
    "setting": "No tools",
    "n": 484,
    "correct": 6,
    "accuracy": 1.2,
    "ci95": [
     0.4,
     2.3
    ],
    "latency_median_s": 0.45,
    "model_loaded_mib": 4535,
    "gpu_peak_mib": 4640,
    "ollama": "0.40.21",
    "pause_every": 10,
    "same_concept_as_earlier": 408,
    "earlier_correct": 6
   },
   {
    "model_key": "qwen2.5-7b",
    "model": "Qwen2.5-7B",
    "condition": "tools_noorac",
    "setting": "Search",
    "n": 484,
    "correct": 61,
    "accuracy": 12.6,
    "ci95": [
     9.7,
     15.7
    ],
    "latency_median_s": 1.48,
    "model_loaded_mib": 4535,
    "gpu_peak_mib": 4640,
    "ollama": "0.40.21",
    "pause_every": 10,
    "same_concept_as_earlier": 464,
    "earlier_correct": 61,
    "covered_items": 134,
    "selected_covered_items": 60
   }
  ],
  "paired": {
   "closed": {
    "diff": 0.2,
    "ci95": [
     -0.8,
     1.2
    ]
   },
   "tools_noorac": {
    "diff": 2.7,
    "ci95": [
     0.6,
     4.8
    ]
   }
  },
  "examples": [
   {
    "uid": "fintagging:fincl_subset:test:10",
    "query": "table: <entity> 614.2 </entity> <entity type> monetaryItemType </entity type> <context> Net Income | 614.2 | 614.2 </context>",
    "value": "614.2",
    "gold": "us-gaap:NetIncomeLoss",
    "candidates_shown": [
     "us-gaap:FairValueInputsLevel2Member",
     "us-gaap:RestructuringReserveSettledWithoutCash2",
     "us-gaap:FinancingReceivableModificationsNumberOfContracts2",
     "us-gaap:FinancingReceivableModificationsPostModificationRecordedInvestment2",
     "us-gaap:FinancingReceivableModificationsPreModificationRecordedInvestment2"
    ],
    "candidates_total": 100,
    "gold_rank": 21,
    "answers": [
     {
      "model": "Qwen2.5-3B",
      "pred": "us-gaap:NetIncomeLossAbstract",
      "in_candidates": true,
      "verdict": "fail"
     },
     {
      "model": "Qwen2.5-7B",
      "pred": "us-gaap:NetIncomeLoss",
      "in_candidates": true,
      "verdict": "pass"
     }
    ],
    "why": "The correct concept is among the candidates. The 7B model picks it; the 3B model picks another candidate (a selection error)."
   },
   {
    "uid": "fintagging:fincl_subset:test:0",
    "query": "table: <entity> 19 </entity> <entity type> monetaryItemType </entity type> <context> Electric \u2014 Other revenues | $ | 25 | $ | 22 | $ | 19 </context>",
    "value": "19",
    "gold": "us-gaap:RevenueNotFromContractWithCustomerOther",
    "candidates_shown": [
     "us-gaap:Revenues",
     "us-gaap:RevenuesAbstract",
     "us-gaap:RelatedPartyTransactionOtherRevenuesFromTransactionsWithRelatedParty",
     "us-gaap:BilledRevenuesMember",
     "us-gaap:UnbilledRevenuesMember"
    ],
    "candidates_total": 100,
    "gold_rank": null,
    "answers": [
     {
      "model": "Qwen2.5-3B",
      "pred": "us-gaap:ElectricOtherRevenues",
      "in_candidates": false,
      "verdict": "fail"
     },
     {
      "model": "Qwen2.5-7B",
      "pred": "us-gaap:Revenues",
      "in_candidates": true,
      "verdict": "fail"
     }
    ],
    "why": "The correct concept is not among the 100 candidates, so neither model can answer correctly (a retrieval error)."
   },
   {
    "uid": "fintagging:fincl_subset:test:114",
    "query": "table: <entity> 8035929 </entity> <entity type> monetaryItemType </entity type> <context> Property and equipment, net | 8,035,929 | \u200b \u200b | 7,228,331 </context>",
    "value": "8035929",
    "gold": "us-gaap:PropertyPlantAndEquipmentNet",
    "candidates_shown": [
     "us-gaap:PropertyPlantAndEquipmentNet",
     "us-gaap:PropertyPlantAndEquipmentNetAbstract",
     "us-gaap:PropertyPlantAndEquipmentOtherNet",
     "us-gaap:PropertyPlantAndEquipmentOwnedNet",
     "us-gaap:PropertyPlantAndEquipmentOtherNetAbstract"
    ],
    "candidates_total": 100,
    "gold_rank": 1,
    "answers": [
     {
      "model": "Qwen2.5-3B",
      "pred": "us-gaap:PropertyPlantAndEquipmentNet",
      "in_candidates": true,
      "verdict": "pass"
     },
     {
      "model": "Qwen2.5-7B",
      "pred": "us-gaap:PropertyPlantAndEquipmentNet",
      "in_candidates": true,
      "verdict": "pass"
     }
    ],
    "why": "The correct concept is among the candidates and both models pick it."
   },
   {
    "uid": "fintagging:fincl_subset:test:110",
    "query": "table: <entity> 10073 </entity> <entity type> monetaryItemType </entity type> <context> Total Assets | $ | 10,073 | $ | 9,714 </context>",
    "value": "10073",
    "gold": "us-gaap:Assets",
    "candidates_shown": [
     "us-gaap:AssetsTotalMember",
     "us-gaap:LiabilitiesTotalMember",
     "us-gaap:InvestmentCompanyTotalReturn",
     "us-gaap:StockholdersEquityTotalMember",
     "us-gaap:TotalReturnSwapMember"
    ],
    "candidates_total": 100,
    "gold_rank": 58,
    "answers": [
     {
      "model": "Qwen2.5-3B",
      "pred": "us-gaap:AssetsMember",
      "in_candidates": true,
      "verdict": "fail"
     },
     {
      "model": "Qwen2.5-7B",
      "pred": "us-gaap:AssetsTotalMember",
      "in_candidates": true,
      "verdict": "fail"
     }
    ],
    "why": "The correct concept is among the candidates, but both models pick another one (a selection error for both)."
   }
  ],
  "instruction": "You are an XBRL tagging expert. Map the numerical entity below to the single most appropriate US-GAAP 2024 taxonomy concept, given its type and context. Reply only with JSON: {\"result\": \"us-gaap:ConceptName\"}",
  "earlier_runtimes": [
   "ollama 0.40.16",
   "unrecorded"
  ],
  "items": [
   {
    "n": 1,
    "uid": "fintagging:fincl_subset:test:0",
    "value": "19",
    "type": "monetaryItemType",
    "row": "Electric \u2014 Other revenues | $ | 25 | $ | 22 | $ | 19",
    "gold": "us-gaap:RevenueNotFromContractWithCustomerOther",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OtherRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ElectricOtherRevenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 2,
    "uid": "fintagging:fincl_subset:test:1",
    "value": "2",
    "type": "monetaryItemType",
    "row": "Amortization of net losses and settlement losses included in net periodic pension cost | 2 | 1 | 2",
    "gold": "us-gaap:OtherComprehensiveIncomeLossAmortizationAdjustmentFromAOCIPensionAndOtherPostretirementBenefitPlansForNetPriorServiceCostCreditBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RetirementPlans_OtherPensionCosts",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanNetPeriodicBenefitCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AmortizationOfNetLossesAndSettlementLossesIncludedInNetPeriodicPensionCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanNetPeriodicBenefitCost",
     "ok": false
    }
   },
   {
    "n": 3,
    "uid": "fintagging:fincl_subset:test:10",
    "value": "614.2",
    "type": "monetaryItemType",
    "row": "Net Income | 614.2 | 614.2",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": 21,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": true
    }
   },
   {
    "n": 4,
    "uid": "fintagging:fincl_subset:test:100",
    "value": "40143.2",
    "type": "monetaryItemType",
    "row": "AEP | $ | 42,642.8 | $ | 38,964.7 | $ | 40,143.2 | $ | 37,325.7",
    "gold": "us-gaap:LongTermDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueEquityLevel1ToLevel2TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinancingReceivableModificationsPostModificationRecordedInvestment2",
     "ok": false
    }
   },
   {
    "n": 5,
    "uid": "fintagging:fincl_subset:test:101",
    "value": "5.6",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DividendsCommonStock",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 6,
    "uid": "fintagging:fincl_subset:test:102",
    "value": "8.50",
    "type": "percentItemType",
    "row": "None",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentItemType",
     "ok": false
    }
   },
   {
    "n": 7,
    "uid": "fintagging:fincl_subset:test:103",
    "value": "6126",
    "type": "monetaryItemType",
    "row": "Guarantee obligations | Amortized cost | 5,451 | \u2014 | 103 | 6,023 | \u2014 | 6,126",
    "gold": "us-gaap:GuaranteesFairValueDisclosure",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancialGuaranteeMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GuaranteeObligationsAmortizedCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GuaranteeObligationsCurrentCarryingValue",
     "ok": false
    }
   },
   {
    "n": 8,
    "uid": "fintagging:fincl_subset:test:104",
    "value": "90083",
    "type": "monetaryItemType",
    "row": "Government | 117,045 | 90,083 | 43,766",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GovernmentMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetCashProvidedByUsedInOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GovernmentAssistanceAmount",
     "ok": false
    }
   },
   {
    "n": 9,
    "uid": "fintagging:fincl_subset:test:105",
    "value": "2307.2",
    "type": "monetaryItemType",
    "row": "EARNINGS ATTRIBUTABLE TO AEP COMMON SHAREHOLDERS | $ | 2,967.1 | $ | 2,208.1 | $ | 2,307.2",
    "gold": "us-gaap:NetIncomeLossAvailableToCommonStockholdersDiluted",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsPerCommonShare",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossFromContinuingOperationsAvailableToCommonShareholdersDiluted",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncomeAttributableToCommonShareholdersOfParent",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UndistributedEarningsLossAvailableToCommonShareholdersBasic",
     "ok": false
    }
   },
   {
    "n": 10,
    "uid": "fintagging:fincl_subset:test:106",
    "value": "0.2",
    "type": "monetaryItemType",
    "row": "For entities where the functional currency is the U.S. dollar, monetary assets and liabilities are remeasured using exchange rates in effect at the balance sheet dates and\u00a0non-monetary\u00a0assets and liabilities are remeasured at historical exchange rates. Revenue and expenses are remeasured at the average exchange rates for the period. Gains or losses from foreign currency remeasurement are included in \u201cOther expense, net\u201d in the consolidated statements of operations. The Company recognized foreign currency transaction losses of $ 2.1 million for the year ended December\u00a031, 2024. The Company recognized foreign currency transaction gains of $ 1.2 million and $ 0.2 million for the years ended December\u00a031, 2023 and 2022, respectively.",
    "gold": "us-gaap:ForeignCurrencyTransactionGainLossBeforeTax",
    "gold_rank": 59,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItemOtherExpenseNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ForeignCurrencyExchangeRateRemeasurement1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ForeignCurrencyTransactionGainLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ForeignCurrencyTransactionGainLossBeforeTax",
     "ok": true
    }
   },
   {
    "n": 11,
    "uid": "fintagging:fincl_subset:test:107",
    "value": "3245.5",
    "type": "monetaryItemType",
    "row": "Electric Generation, Transmission and Distribution | $ | 3,769.3 | $ | 3,464.1 | $ | 3,245.5",
    "gold": "us-gaap:Revenues",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ElectricDistributionMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap PropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PublicUtilitiesPropertyPlantAndEquipmentTransmissionAndDistribution",
     "ok": false
    }
   },
   {
    "n": 12,
    "uid": "fintagging:fincl_subset:test:108",
    "value": "4511",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncreaseDecreaseInOtherCurrentAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 13,
    "uid": "fintagging:fincl_subset:test:109",
    "value": "4862",
    "type": "monetaryItemType",
    "row": "PPL Electric | 5,214 | 4,862 | 4,567 | 4,475",
    "gold": "us-gaap:DebtInstrumentFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInDeferredElectricCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatedOperatingRevenueElectricNonNuclear",
     "ok": false
    }
   },
   {
    "n": 14,
    "uid": "fintagging:fincl_subset:test:11",
    "value": "70",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossCashFlowHedgeGainLossBeforeReclassificationAndTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 15,
    "uid": "fintagging:fincl_subset:test:110",
    "value": "10073",
    "type": "monetaryItemType",
    "row": "Total Assets | $ | 10,073 | $ | 9,714",
    "gold": "us-gaap:Assets",
    "gold_rank": 58,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 16,
    "uid": "fintagging:fincl_subset:test:111",
    "value": "6.2",
    "type": "percentItemType",
    "row": "Private real estate | 6.2 | 6.5 | \u2014 | \u2014 | \u2014 | \u2014",
    "gold": "us-gaap:DefinedBenefitPlanWeightedAverageAssetAllocations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsPercentage",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RealEstateAccumulatedDepreciation",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TotalRealEstateAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RealEstateTable",
     "ok": false
    }
   },
   {
    "n": 17,
    "uid": "fintagging:fincl_subset:test:112",
    "value": "7539",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 18,
    "uid": "fintagging:fincl_subset:test:113",
    "value": "30.4",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanBenefitObligationBenefitsPaid",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 19,
    "uid": "fintagging:fincl_subset:test:114",
    "value": "8035929",
    "type": "monetaryItemType",
    "row": "Property and equipment, net | 8,035,929 | \u200b \u200b | 7,228,331",
    "gold": "us-gaap:PropertyPlantAndEquipmentNet",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:PropertyAndEquipmentNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetPropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": true
    }
   },
   {
    "n": 20,
    "uid": "fintagging:fincl_subset:test:115",
    "value": "554",
    "type": "monetaryItemType",
    "row": "Property and equipment, net | $ | 554 | $ | 465",
    "gold": "us-gaap:PropertyPlantAndEquipmentAndFinanceLeaseRightOfUseAssetAfterAccumulatedDepreciationAndAmortization",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetPropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": false
    }
   },
   {
    "n": 21,
    "uid": "fintagging:fincl_subset:test:116",
    "value": "86.70",
    "type": "monetaryItemType",
    "row": "Aggregate investment securities with carrying values of approximately $ 86.70 billion and $ 71.30 billion as of  December 31, 2024 and 2023, respectively, were designated as pledged for public and trust deposits, short-term borrowings and for other purposes as provided by law.",
    "gold": "us-gaap:DebtSecurities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentSecurities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TransfersAccountedForAsSecuredBorrowingsAssetsCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InvestmentsInAvailableForSaleSecurities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SecurityOwnedAndPledgedAsCollateralFairValue",
     "ok": false
    }
   },
   {
    "n": 22,
    "uid": "fintagging:fincl_subset:test:117",
    "value": "3172329",
    "type": "monetaryItemType",
    "row": "Total held-for-investment loans, net (2) Total held-for-investment loans, net (2) | 3,085,756 | 86,573 | 3,172,329 | 3,025,079 | 58,586 | 3,083,665",
    "gold": "us-gaap:MortgageLoansOnRealEstateCommercialAndConsumerNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetInvestmentHedgeDerivativesAtFairValueNetTotalAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:HeldForInvestmentLoansNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LoansReceivableHeldForSaleNet",
     "ok": false
    }
   },
   {
    "n": 23,
    "uid": "fintagging:fincl_subset:test:118",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Restricted Cash | $ | 48.9 | $ | \u2014 | $ | \u2014 | $ | \u2014 | $ | 48.9",
    "gold": "us-gaap:DerivativeAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    }
   },
   {
    "n": 24,
    "uid": "fintagging:fincl_subset:test:119",
    "value": "none",
    "type": "sharesItemType",
    "row": "None",
    "gold": "us-gaap:CommonStockSharesOutstanding",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": true
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Shares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharesItemType",
     "ok": false
    }
   },
   {
    "n": 25,
    "uid": "fintagging:fincl_subset:test:12",
    "value": "151932",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsOfDividends",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 26,
    "uid": "fintagging:fincl_subset:test:120",
    "value": "396",
    "type": "monetaryItemType",
    "row": "Land rights and easements | $ | 396 | $ | 141 | $ | 389 | $ | 138",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LandAndLandImprovements",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap LandRightsAndEasements",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Land",
     "ok": false
    }
   },
   {
    "n": 27,
    "uid": "fintagging:fincl_subset:test:121",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Loss/(gain) on extinguishment of debt | \u2014 | \u2014 | ( 38 )",
    "gold": "us-gaap:RepaymentsOfCommercialPaper",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:LossOnExtinguishmentOfDebt",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GainLossOnExtinguishmentOfDebtGainLossNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_LossGainOnExtinguishmentOfDebt",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GainsLossesOnExtinguishmentOfDebt",
     "ok": false
    }
   },
   {
    "n": 28,
    "uid": "fintagging:fincl_subset:test:122",
    "value": "3.06",
    "type": "perShareItemType",
    "row": "Basic | $ | 4.37 | $ | 3.06 | $ | 4.18",
    "gold": "us-gaap:IncomeLossFromContinuingOperationsPerBasicShare",
    "gold_rank": 26,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationNetParValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareBasic",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapBasicEarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareBasic",
     "ok": false
    }
   },
   {
    "n": 29,
    "uid": "fintagging:fincl_subset:test:123",
    "value": "16",
    "type": "monetaryItemType",
    "row": "Income taxes | 137 | 168 | 16 | 321",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxesTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ProvisionForIncomeTaxes",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaid",
     "ok": false
    }
   },
   {
    "n": 30,
    "uid": "fintagging:fincl_subset:test:124",
    "value": "56",
    "type": "monetaryItemType",
    "row": "Income tax expense (benefit) related to items of other comprehensive income (loss) | 48 | \u200b \u200b | 48 | \u200b \u200b | 56 | \u200b \u200b",
    "gold": "us-gaap:OtherComprehensiveIncomeLossTaxPortionAttributableToParent1",
    "gold_rank": 16,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpenseOtherComprehensiveIncome",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeTaxExpenseBenefitRelatedToItemsOfOtherComprehensiveIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossTax",
     "ok": false
    }
   },
   {
    "n": 31,
    "uid": "fintagging:fincl_subset:test:125",
    "value": "137",
    "type": "monetaryItemType",
    "row": "Actual return on plan assets | 137 | 363",
    "gold": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Retainage",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Net Unrealized Gains And Losses",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
     "ok": true
    }
   },
   {
    "n": 32,
    "uid": "fintagging:fincl_subset:test:126",
    "value": "237.0",
    "type": "sharesItemType",
    "row": "Basic | 228.0 | 229.7 | 237.0",
    "gold": "us-gaap:WeightedAverageNumberOfSharesOutstandingBasic",
    "gold_rank": 18,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfSharesOutstandingBasic",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapBasicEarningsLossPerShareFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfSharesOutstandingBasic",
     "ok": true
    }
   },
   {
    "n": 33,
    "uid": "fintagging:fincl_subset:test:127",
    "value": "2233",
    "type": "monetaryItemType",
    "row": "Balance, December 31, 2021 | $ | 2,233 | $ | 182 | $ | ( 473 ) | $ | ( 749 ) | $ | 1,193",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    }
   },
   {
    "n": 34,
    "uid": "fintagging:fincl_subset:test:128",
    "value": "3992",
    "type": "monetaryItemType",
    "row": "Property, Plant and Equipment, net | 3,992",
    "gold": "us-gaap:BusinessCombinationRecognizedIdentifiableAssetsAcquiredAndLiabilitiesAssumedPropertyPlantAndEquipment",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:LongTermInvestments",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentNet",
     "ok": false
    }
   },
   {
    "n": 35,
    "uid": "fintagging:fincl_subset:test:129",
    "value": "2.79",
    "type": "percentItemType",
    "row": "None",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentItemType",
     "ok": false
    }
   },
   {
    "n": 36,
    "uid": "fintagging:fincl_subset:test:13",
    "value": "2007.2",
    "type": "monetaryItemType",
    "row": "Depreciation and Amortization | 2,007.2 | 746.7 | 355.0 | 93.0 | 3,201.9 | 0.9 | \u2014 | 3,202.8",
    "gold": "us-gaap:UtilitiesOperatingExpenseDepreciationAndAmortization",
    "gold_rank": 16,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DepreciationAndAmortizationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalDepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    }
   },
   {
    "n": 37,
    "uid": "fintagging:fincl_subset:test:130",
    "value": "27912",
    "type": "monetaryItemType",
    "row": "Common stock $ 0.10 par value authorized \u2013 350,000 shares, issued and outstanding \u2013 279,129 shares as of December\u00a031,\u00a02024 and 245,282 shares as of December\u00a031,\u00a02023 issued issued outstanding outstanding | 27,912 | \u200b \u200b | 24,528",
    "gold": "us-gaap:CommonStockValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStock",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NumberOfCommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    }
   },
   {
    "n": 38,
    "uid": "fintagging:fincl_subset:test:131",
    "value": "238.5",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:InterestExpenseNonoperating",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 39,
    "uid": "fintagging:fincl_subset:test:132",
    "value": "1751",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsAccumulatedAmortization",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 40,
    "uid": "fintagging:fincl_subset:test:133",
    "value": "204",
    "type": "monetaryItemType",
    "row": "2025 | $ | 204",
    "gold": "us-gaap:LesseeOperatingLeaseLiabilityPaymentsDueNextTwelveMonths",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayableDueWithinOneYear",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AcceleratedShareRepurchaseProgramAdjustment",
     "ok": false
    }
   },
   {
    "n": 41,
    "uid": "fintagging:fincl_subset:test:134",
    "value": "90684",
    "type": "monetaryItemType",
    "row": "Balance as of December 31, 2024 | $ | 127,304 | $ | ( 36,620 ) | $ | 90,684",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    }
   },
   {
    "n": 42,
    "uid": "fintagging:fincl_subset:test:135",
    "value": "3",
    "type": "monetaryItemType",
    "row": "> 100 > 100 | 1 | 1 | \u2014 | \u2014 | \u2014 | 1 | 3",
    "gold": "us-gaap:FinancingReceivableExcludingAccruedInterestYearFourOriginatedThreeYearsBeforeCurrentFiscalYear",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DisposalGroupIncludingDiscontinuedOperationGoodwill1",
     "ok": false
    }
   },
   {
    "n": 43,
    "uid": "fintagging:fincl_subset:test:136",
    "value": "62",
    "type": "monetaryItemType",
    "row": "Furniture and fixtures | 62 | 66",
    "gold": "us-gaap:PropertyPlantAndEquipmentGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentProperty",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentGross",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:FurnitureAndFixtures",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FurnitureAndFixturesGross",
     "ok": false
    }
   },
   {
    "n": 44,
    "uid": "fintagging:fincl_subset:test:137",
    "value": "32",
    "type": "monetaryItemType",
    "row": "Total Current Expense (Benefit) | 32 | ( 138 ) | 22",
    "gold": "us-gaap:CurrentIncomeTaxExpenseBenefit",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueOrLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalCurrentExpenses",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CurrentIncomeTaxExpenseBenefit",
     "ok": true
    }
   },
   {
    "n": 45,
    "uid": "fintagging:fincl_subset:test:138",
    "value": "1320",
    "type": "monetaryItemType",
    "row": "Ending balance December 31, 2023 | 1,293 | 27 | 1,320",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Balance",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesAssumed1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Total Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesAssumed1",
     "ok": false
    }
   },
   {
    "n": 46,
    "uid": "fintagging:fincl_subset:test:139",
    "value": "0.01",
    "type": "perShareItemType",
    "row": "None",
    "gold": "us-gaap:CommonStockParOrStatedValuePerShare",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PerShareItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PerShareAmount",
     "ok": false
    }
   },
   {
    "n": 47,
    "uid": "fintagging:fincl_subset:test:14",
    "value": "52.4",
    "type": "monetaryItemType",
    "row": "Income Tax Expense (Benefit) | ( 39.2 ) | 102.1 | 190.3 | 75.1 | ( 95.2 ) | 52.4 | ( 99.6 ) | ( 184.0 )",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": 13,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeTaxExpenseBenefit",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    }
   },
   {
    "n": 48,
    "uid": "fintagging:fincl_subset:test:140",
    "value": "805",
    "type": "monetaryItemType",
    "row": "Right-of-use assets Right-of-use assets Right-of-use assets | 818 | 805",
    "gold": "us-gaap:OperatingLeaseRightOfUseAsset",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeaseRightOfUseAsset",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap RightOfUseAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseRightOfUseAsset",
     "ok": false
    }
   },
   {
    "n": 49,
    "uid": "fintagging:fincl_subset:test:141",
    "value": "320",
    "type": "monetaryItemType",
    "row": "\u200b \u200b | \u200b \u200b | Sub-total | \u200b \u200b | 941 | \u200b \u200b | \u200b \u200b | 1,629 | \u200b \u200b | \u200b \u200b | ( 2,250 ) | \u200b \u200b | \u200b \u200b | 320",
    "gold": "us-gaap:OffBalanceSheetCreditLossLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel2Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 50,
    "uid": "fintagging:fincl_subset:test:142",
    "value": "10",
    "type": "monetaryItemType",
    "row": "Purchases, sales and settlements | 19 | 10",
    "gold": "us-gaap:DefinedBenefitPlanPurchasesSalesAndSettlements",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SalesPurchasesAndSettlements",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanPurchasesSalesAndSettlements",
     "ok": true
    }
   },
   {
    "n": 51,
    "uid": "fintagging:fincl_subset:test:143",
    "value": "7.93",
    "type": "percentItemType",
    "row": "Discount rate | 5.60 | % | 5.15 | % | 7.93 | % | 4.44 | % | 6.24 | % | 5.72 | %",
    "gold": "us-gaap:DefinedBenefitPlanAssumptionsUsedCalculatingBenefitObligationDiscountRate",
    "gold_rank": 20,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementDiscountRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MeasurementInputDiscountRateMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DiscountRate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MeasurementInputDiscountRateMember",
     "ok": false
    }
   },
   {
    "n": 52,
    "uid": "fintagging:fincl_subset:test:144",
    "value": "108",
    "type": "monetaryItemType",
    "row": "The Company does not enter into cross-currency swaps for investment or speculative purposes. For the years ended December\u00a031, 2024 and 2023, the Company recorded gains (losses) of $ 147 million and $( 108 )\u00a0million, respectively, within AOCI as a result of these cross-currency swaps. The Company recognized $ 36 million and $ 3 million related to the excluded component as a reduction of interest expense for the years ended December\u00a031, 2024 and",
    "gold": "us-gaap:ForeignCurrencyTransactionLossBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AociDerivativeQualifyingAsHedgeExcludedComponentNoncontrollingInterestMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetCurtailmentLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AociDerivativeQualifyingAsHedgeExcludedComponentNoncontrollingInterestMember",
     "ok": false
    }
   },
   {
    "n": 53,
    "uid": "fintagging:fincl_subset:test:145",
    "value": "3.0",
    "type": "monetaryItemType",
    "row": "Investments in Equity Method Investees | $ | 10.0 | $ | 3.0 | $ | 905.8 | $ | 100.6 | $ | 1,019.4 | $ | 54.2 | $ | \u2014 | $ | 1,073.6",
    "gold": "us-gaap:EquityMethodInvestments",
    "gold_rank": 9,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromEquityMethodInvestments",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EquityMethodInvestments",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InvestmentsInEquityMethodInvestees",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EquityMethodInvestmentNonconsolidatedInvesteeOrGroupOfInvesteesMember",
     "ok": false
    }
   },
   {
    "n": 54,
    "uid": "fintagging:fincl_subset:test:146",
    "value": "22",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 55,
    "uid": "fintagging:fincl_subset:test:147",
    "value": "7",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 56,
    "uid": "fintagging:fincl_subset:test:148",
    "value": "80",
    "type": "monetaryItemType",
    "row": "Service cost | 79 | 80 | 20 | 18 | 3 | 5",
    "gold": "us-gaap:DefinedBenefitPlanServiceCost",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ServiceCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TypeOfCostGoodOrServiceExtensibleList",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.ServiceCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanServiceCost",
     "ok": true
    }
   },
   {
    "n": 57,
    "uid": "fintagging:fincl_subset:test:149",
    "value": "1822",
    "type": "monetaryItemType",
    "row": "Balance at December 31, 2021 | 29.7 | $ | \u2014 | $ | 1,822 | $ | ( 53 ) | $ | ( 100 ) | $ | ( 692 ) | $ | 977",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ServicingAssetAtAmortizedValueBalance",
     "ok": false
    }
   },
   {
    "n": 58,
    "uid": "fintagging:fincl_subset:test:15",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Asset Impairment and Other Related Charges | 13.4 | \u2014 | \u2014",
    "gold": "us-gaap:OtherAssetImpairmentCharges",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetImpairmentCharges",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AssetImpairmentLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetImpairmentCharges",
     "ok": false
    }
   },
   {
    "n": 59,
    "uid": "fintagging:fincl_subset:test:150",
    "value": "40",
    "type": "monetaryItemType",
    "row": "Includes approximately $ 31 million, $ 40 million and $ 48 million of interest costs that were capitalized as part of property, plant and equipment during the years ended December\u00a031, 2024, 2023 and 2022, respectively.",
    "gold": "us-gaap:InterestCostsCapitalized",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestCostsCapitalizedAsPartOfPropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentInterestCapitalization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap CapitalizedInterest",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PropertyPlantAndEquipmentInterestCapitalization",
     "ok": false
    }
   },
   {
    "n": 60,
    "uid": "fintagging:fincl_subset:test:151",
    "value": "22",
    "type": "monetaryItemType",
    "row": "CRT products (3) CRT products (3) | \u2014 | 29 | 15 | 1,738 | 22",
    "gold": "us-gaap:VariableInterestEntityEntityMaximumLossExposureAmount",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InventoryCrudeOilProductsAndMerchandise",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ShortTermInvestments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    }
   },
   {
    "n": 61,
    "uid": "fintagging:fincl_subset:test:152",
    "value": "114.7",
    "type": "monetaryItemType",
    "row": "Goodwill | 114.7",
    "gold": "us-gaap:Goodwill",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    }
   },
   {
    "n": 62,
    "uid": "fintagging:fincl_subset:test:153",
    "value": "7860354",
    "type": "monetaryItemType",
    "row": "Total Waste Connections\u2019 equity | 7,860,354 | \u200b \u200b | 7,692,809",
    "gold": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareholdersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:StockholdersEquityTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:StockholdersEquityTotalMember",
     "ok": false
    }
   },
   {
    "n": 63,
    "uid": "fintagging:fincl_subset:test:154",
    "value": "770",
    "type": "monetaryItemType",
    "row": "Total segment depreciation and amortization expense Total segment depreciation and amortization expense | 770 | 718 | 734",
    "gold": "us-gaap:DepreciationDepletionAndAmortization",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:SegmentAssetsAndLiabilitiesCashDifferences",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalDepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    }
   },
   {
    "n": 64,
    "uid": "fintagging:fincl_subset:test:155",
    "value": "7502",
    "type": "monetaryItemType",
    "row": "2026 | 7,502",
    "gold": "us-gaap:LesseeOperatingLeaseLiabilityPaymentsDueYearTwo",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 65,
    "uid": "fintagging:fincl_subset:test:156",
    "value": "271.5",
    "type": "monetaryItemType",
    "row": "Depreciation and Amortization | $ 196.3 | $ 57.5 | $ 253.8 | $ 17.7 | $ 271.5",
    "gold": "us-gaap:DepreciationDepletionAndAmortization",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DepreciationAndAmortizationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalDepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    }
   },
   {
    "n": 66,
    "uid": "fintagging:fincl_subset:test:157",
    "value": "198849",
    "type": "monetaryItemType",
    "row": "Capital expenditures | \u200b \u200b | $ | 198,849 | \u200b \u200b | $ | 190,912 | \u200b \u200b | $ | 191,817 | \u200b \u200b | $ | 174,805 | \u200b \u200b | $ | 147,596 | \u200b \u200b | $ | 129,373 | \u200b \u200b | $ | 22,636 | \u200b \u200b | $ | 1,055,988 | \u200b \u200b",
    "gold": "us-gaap:SegmentExpenditureAdditionToLongLivedAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CostOfGoodsSold",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap CapitalExpenditures",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    }
   },
   {
    "n": 67,
    "uid": "fintagging:fincl_subset:test:158",
    "value": "3042804",
    "type": "monetaryItemType",
    "row": "Total | $ | 1,253,170 | $ | 1,789,634 | $ | 3,042,804 | $ | 1,351,616 | $ | 1,723,958 | $ | 3,075,574",
    "gold": "us-gaap:MineralPropertiesNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromLoanOriginations1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsAcquired1",
     "ok": false
    }
   },
   {
    "n": 68,
    "uid": "fintagging:fincl_subset:test:159",
    "value": "3326",
    "type": "monetaryItemType",
    "row": "Net sales Net sales | $ | 3,326 | $ | 1,558 | $ | 4,884",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromSalesOrServices",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SalesRevenueNetMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.NetSales",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SalesRevenueNetMember",
     "ok": false
    }
   },
   {
    "n": 69,
    "uid": "fintagging:fincl_subset:test:16",
    "value": "179948",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DepreciationDepletionAndAmortization",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 70,
    "uid": "fintagging:fincl_subset:test:160",
    "value": "8063",
    "type": "monetaryItemType",
    "row": "Balance, beginning of period | $ | 8,143 | $ | 118 | $ | 8,063 | $ | 132",
    "gold": "us-gaap:ReinsuranceRecoverablesOnPaidAndUnpaidLosses",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccountBeginningBalance",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_BalanceSheetBeginningOfPeriod",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    }
   },
   {
    "n": 71,
    "uid": "fintagging:fincl_subset:test:161",
    "value": "2052",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:AdministrativeFeesExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 72,
    "uid": "fintagging:fincl_subset:test:162",
    "value": "429",
    "type": "monetaryItemType",
    "row": "Natural gas | $ | ( 410 ) | $ | 272 | $ | ( 138 ) | $ | ( 615 ) | $ | 429 | $ | ( 186 )",
    "gold": "us-gaap:DerivativeLiabilityFairValueGrossAssetAndRightToReclaimCashOffset",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GasDistributionMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NaturalGasAndOtherLiquidsNetCashProvidedByOrUsedInOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GasDistributionMember",
     "ok": false
    }
   },
   {
    "n": 73,
    "uid": "fintagging:fincl_subset:test:163",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Domestic | $ | 411.3 | $ | \u2014 | $ | \u2014 | $ | \u2014 | $ | 411.3 | 10.0 | %",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepositsDomestic",
     "ok": false
    }
   },
   {
    "n": 74,
    "uid": "fintagging:fincl_subset:test:164",
    "value": "179",
    "type": "monetaryItemType",
    "row": "Customer-related and non-compete agreements | $ | 248 | $ | ( 69 ) | $ | 179",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NoncompeteAgreementsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Goodwill",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CustomerRelatedIntangibleAssetsMember",
     "ok": false
    }
   },
   {
    "n": 75,
    "uid": "fintagging:fincl_subset:test:165",
    "value": "101.9",
    "type": "monetaryItemType",
    "row": "Confirmed obligations outstanding at the end of the period | $ | 101.9",
    "gold": "us-gaap:SupplierFinanceProgramObligationCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Obligations",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CurrentPortionOfLongTermDebtDueWithinOneYear",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ObligationsMember",
     "ok": false
    }
   },
   {
    "n": 76,
    "uid": "fintagging:fincl_subset:test:166",
    "value": "161979",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsToAcquireRealEstate",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 77,
    "uid": "fintagging:fincl_subset:test:167",
    "value": "6456319",
    "type": "monetaryItemType",
    "row": "United States | \u200b \u200b | $ | 6,870,901 | \u200b \u200b | $ | 6,456,319",
    "gold": "us-gaap:PropertyPlantAndEquipmentNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NumberOfStatesInWhichEntityOperates",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    }
   },
   {
    "n": 78,
    "uid": "fintagging:fincl_subset:test:168",
    "value": "72.1",
    "type": "monetaryItemType",
    "row": "Total Regulatory Assets Currently Not Earning a Return | 72.1 | 108.7",
    "gold": "us-gaap:RegulatoryAssetsNoncurrent",
    "gold_rank": 32,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalRegulatoryAssetsCurrentlyNotEarningAReturn",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RemainingRecoveryPeriodOfRegulatoryAssetsForWhichNoReturnOnInvestmentDuringRecoveryPeriodIsProvided1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalRegulatoryAssetsCurrentlyNotEarningAReturn",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssetsCurrent",
     "ok": false
    }
   },
   {
    "n": 79,
    "uid": "fintagging:fincl_subset:test:169",
    "value": "19011",
    "type": "monetaryItemType",
    "row": "Australia | 28,966 | 19,011 | 15,672",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate201815Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 80,
    "uid": "fintagging:fincl_subset:test:17",
    "value": "593551",
    "type": "monetaryItemType",
    "row": "Capital expenditures | \u200b \u200b | $ | 110,822 | \u200b \u200b | $ | 459,175 | \u200b \u200b | $ | 17,787 | \u200b \u200b | $ | 5,767 | \u200b \u200b | $ | 593,551 | \u200b \u200b | $ | 16,176 | \u200b \u200b | $ | 609,727",
    "gold": "us-gaap:PaymentsToAcquireProductiveAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap CapitalExpenditures",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    }
   },
   {
    "n": 81,
    "uid": "fintagging:fincl_subset:test:170",
    "value": "41",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ReclassificationFromAociCurrentPeriodBeforeTaxAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 82,
    "uid": "fintagging:fincl_subset:test:171",
    "value": "27927",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:GainLossOnDispositionOfAssets1",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 83,
    "uid": "fintagging:fincl_subset:test:172",
    "value": "654.5",
    "type": "monetaryItemType",
    "row": "Residential | 427.2 | 227.3 | 654.5",
    "gold": "us-gaap:RevenueFromContractWithCustomerIncludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromSalesOfResidentialProperty",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetReceivables",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ResidentialMortgageMember",
     "ok": false
    }
   },
   {
    "n": 84,
    "uid": "fintagging:fincl_subset:test:173",
    "value": "7",
    "type": "monetaryItemType",
    "row": "Conversion of redeemable convertible preferred stock to common stock in connection with initial public offering | ( 73,021,449 ) | ( 1,853,492 ) | 5,104,017 | 1 | 67,917,432 | 7 | 1,853,486 | \u2014 | \u2014 | 1,853,494",
    "gold": "us-gaap:StockIssuedDuringPeriodValueConversionOfConvertibleSecurities",
    "gold_rank": 63,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ConversionOfStockAmountConverted1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ConversionOfStockAmountConverted1",
     "ok": false
    }
   },
   {
    "n": 85,
    "uid": "fintagging:fincl_subset:test:174",
    "value": "333",
    "type": "monetaryItemType",
    "row": "Direct obligations | $ | 333 | $ | 2 | $ | 5,416 | $ | 163 | $ | 5,749 | $ | 165",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleContinuousUnrealizedLossPositionLessThan12Months",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ObligationsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap DirectObligationsAndOtherFinancingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ObligationsMember",
     "ok": false
    }
   },
   {
    "n": 86,
    "uid": "fintagging:fincl_subset:test:176",
    "value": "8.9",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:AccountsReceivableNetCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 87,
    "uid": "fintagging:fincl_subset:test:177",
    "value": "5.4",
    "type": "monetaryItemType",
    "row": "Income Tax Expense (Benefit) | $ | 5.4 | $ | 72.6 | $ | 169.1 | $ | 18.2 | $ | 4.2 | $ | 44.2 | $ | ( 49.2 ) | $ | ( 25.2 )",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": 22,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeTaxExpenseBenefit",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    }
   },
   {
    "n": 88,
    "uid": "fintagging:fincl_subset:test:178",
    "value": "156",
    "type": "monetaryItemType",
    "row": "Debentures, 6.85 %, due 2029 Debentures, 6.85 %, due 2029 | $ | 156 | $ | 157",
    "gold": "us-gaap:LongTermDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestExpenseSubordinatedNotesAndDebentures",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.LongTermDebtDueWithinOneYearFromTheBalanceSheetDate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SubordinatedDebenturesSubjectToMandatoryRedemptionMember",
     "ok": false
    }
   },
   {
    "n": 89,
    "uid": "fintagging:fincl_subset:test:179",
    "value": "1",
    "type": "monetaryItemType",
    "row": "Translation adjustment | 3 | 1",
    "gold": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssetsStillHeld",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TranslationAdjustment",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ForeignCurrencyTranslationAdjustmentDescription",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ForeignCurrencyTranslationAdjustment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccumulatedTranslationAdjustmentMember",
     "ok": false
    }
   },
   {
    "n": 90,
    "uid": "fintagging:fincl_subset:test:18",
    "value": "246",
    "type": "monetaryItemType",
    "row": "Speculative | 607 | 174 | 44 | 246 | 46 | 43 | 226 | 1,386",
    "gold": "us-gaap:FinancingReceivableExcludingAccruedInterestYearFourOriginatedThreeYearsBeforeCurrentFiscalYear",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GainLossOnDispositionOfAssets1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfOtherAssets1",
     "ok": false
    }
   },
   {
    "n": 91,
    "uid": "fintagging:fincl_subset:test:180",
    "value": "17411",
    "type": "monetaryItemType",
    "row": "Goodwill acquired | \u200b \u200b | 85,147 | \u200b \u200b | \u200b \u200b | 17,411 | \u200b \u200b | \u200b \u200b | 148,093 | \u200b \u200b | \u200b \u200b | 2,074 | \u200b \u200b | \u200b \u200b | 343,531 | \u200b \u200b | \u200b \u200b | 103,258 | \u200b \u200b | 699,514",
    "gold": "us-gaap:GoodwillAcquiredDuringPeriod",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BusinessCombinationRecognizedIdentifiableAssetsAcquiredGoodwillAndLiabilitiesAssumedNet",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Goodwill",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GoodwillAcquiredDuringPeriod",
     "ok": true
    }
   },
   {
    "n": 92,
    "uid": "fintagging:fincl_subset:test:181",
    "value": "18.5",
    "type": "monetaryItemType",
    "row": "Contract Assets (a) Contract Assets (a) | $ 15.9 | $ 18.5",
    "gold": "us-gaap:ContractWithCustomerAssetNetNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SeriesAMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ContractAssetsAcquired",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommodityContractAssetCurrent",
     "ok": false
    }
   },
   {
    "n": 93,
    "uid": "fintagging:fincl_subset:test:182",
    "value": "580",
    "type": "monetaryItemType",
    "row": "Balance, January\u00a01 | $ | 380 | $ | 589 | $ | 580",
    "gold": "us-gaap:UnrecognizedTaxBenefits",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Balance",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InvestmentOwnedBalancePrincipalAmount",
     "ok": false
    }
   },
   {
    "n": 94,
    "uid": "fintagging:fincl_subset:test:183",
    "value": "952",
    "type": "monetaryItemType",
    "row": "Fermi 2 asset retirement obligation | 951 | 952 | 951 | 952",
    "gold": "us-gaap:RegulatoryAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Asset Retirement Obligation_Financial Estimate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetRetirementObligation",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.AssetRetirementObligation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetRetirementObligation",
     "ok": false
    }
   },
   {
    "n": 95,
    "uid": "fintagging:fincl_subset:test:184",
    "value": "6.50",
    "type": "perShareItemType",
    "row": "None",
    "gold": "us-gaap:CommonStockParOrStatedValuePerShare",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareBasic",
     "ok": false
    }
   },
   {
    "n": 96,
    "uid": "fintagging:fincl_subset:test:185",
    "value": "13",
    "type": "monetaryItemType",
    "row": "State income taxes, net of federal income tax benefit | 14 | 13 | 13",
    "gold": "us-gaap:IncomeTaxReconciliationStateAndLocalIncomeTaxes",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxReconciliationStateAndLocalIncomeTaxes",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-StateIncomeTaxesNetOfFederalIncomeTaxBenefit",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:StateAndLocalIncomeTaxExpenseBenefitContinuingOperations",
     "ok": false
    }
   },
   {
    "n": 97,
    "uid": "fintagging:fincl_subset:test:186",
    "value": "229519",
    "type": "monetaryItemType",
    "row": "Prepaid expenses and other current assets | 229,519 | \u200b \u200b | 206,433",
    "gold": "us-gaap:PrepaidExpenseAndOtherAssetsCurrent",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:PrepaidAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PrepaidExpensesAndOtherCurrentAssetsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PrepaidExpensesAndOtherCurrentAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PrepaidExpensesAndOtherCurrentAssetsMember",
     "ok": false
    }
   },
   {
    "n": 98,
    "uid": "fintagging:fincl_subset:test:187",
    "value": "1022",
    "type": "monetaryItemType",
    "row": "$ | 1,022 | $ | 1",
    "gold": "us-gaap:RevenueRemainingPerformanceObligation",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueOrOtherCashInflows",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromLoanOriginations1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesAssumed1",
     "ok": false
    }
   },
   {
    "n": 99,
    "uid": "fintagging:fincl_subset:test:188",
    "value": "20766",
    "type": "monetaryItemType",
    "row": "Industrial | Etna, OH | \u2014 | 3,113 | 20,766 | 23,879 | 346 | 2024",
    "gold": "us-gaap:RealEstateAndAccumulatedDepreciationCarryingAmountOfBuildingsAndImprovements",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestAndFeeIncomeLoansCommercialIndustrialAndAgriculturalLoans",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestAndFeeIncomeLoansCommercialIndustrialAndAgriculturalLoans",
     "ok": false
    }
   },
   {
    "n": 100,
    "uid": "fintagging:fincl_subset:test:189",
    "value": "154.9",
    "type": "monetaryItemType",
    "row": "For tax purpose, the purchase price allocation resulted in $ 154.9 million of deductible goodwill.",
    "gold": "us-gaap:BusinessAcquisitionPurchasePriceAllocationGoodwillExpectedTaxDeductibleAmount",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GoodwillPurchasePriceAllocationGoodwillExpectedTaxDeductibleAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DeductibleGoodwill",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BusinessAcquisitionPurchasePriceAllocationGoodwillExpectedTaxDeductibleAmount",
     "ok": true
    }
   },
   {
    "n": 101,
    "uid": "fintagging:fincl_subset:test:19",
    "value": "3660",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsToAcquireBusinessesNetOfCashAcquired",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 102,
    "uid": "fintagging:fincl_subset:test:190",
    "value": "206",
    "type": "monetaryItemType",
    "row": "Income tax expense at 21% statutory rate | $ | 218 | $ | 179 | $ | 206",
    "gold": "us-gaap:IncomeTaxReconciliationIncomeTaxExpenseBenefitAtFederalStatutoryIncomeTaxRate",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxReconciliationIncomeTaxExpenseBenefitAtFederalStatutoryIncomeTaxRate",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeTaxProvision",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxReconciliationIncomeTaxExpenseBenefitAtFederalStatutoryIncomeTaxRate",
     "ok": true
    }
   },
   {
    "n": 103,
    "uid": "fintagging:fincl_subset:test:191",
    "value": "3863",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanAmountsRecognizedInBalanceSheet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 104,
    "uid": "fintagging:fincl_subset:test:192",
    "value": "42",
    "type": "monetaryItemType",
    "row": "December 31, 2024 | $ | 166 | $ | ( 12 ) | $ | \u2014 | $ | 42 | $ | 196",
    "gold": "us-gaap:ValuationAllowancesAndReservesAdjustments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TaxYear2024Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Liabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 105,
    "uid": "fintagging:fincl_subset:test:193",
    "value": "140",
    "type": "monetaryItemType",
    "row": "Interest expense, net | 205 | 213 | 140",
    "gold": "us-gaap:InterestExpenseNonoperating",
    "gold_rank": 17,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetInterestExpense",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    }
   },
   {
    "n": 106,
    "uid": "fintagging:fincl_subset:test:194",
    "value": "4.6",
    "type": "monetaryItemType",
    "row": "Balance as of December 31, 2022 | $ | 160.4 | $ | 69.1 | $ | 4.6 | $ | ( 40.0 ) | $ | 23.7 | $ | 14.2",
    "gold": "us-gaap:FairValueNetDerivativeAssetLiabilityMeasuredOnRecurringBasisWithUnobservableInputs",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceWithdrawal",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtCarryingValue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceTable",
     "ok": false
    }
   },
   {
    "n": 107,
    "uid": "fintagging:fincl_subset:test:195",
    "value": "1189",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ProceedsFromPaymentsForOtherFinancingActivities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 108,
    "uid": "fintagging:fincl_subset:test:196",
    "value": "1254",
    "type": "monetaryItemType",
    "row": "Depreciation | 1,279 | 1,254 | 1,181",
    "gold": "us-gaap:Depreciation",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DepreciationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccumulatedDepreciationDepletionAndAmortizationSaleOfPropertyPlantAndEquipment1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DepreciationOfPropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccumulatedDepreciationDepletionAndAmortizationSaleOfPropertyPlantAndEquipment1",
     "ok": false
    }
   },
   {
    "n": 109,
    "uid": "fintagging:fincl_subset:test:197",
    "value": "57",
    "type": "monetaryItemType",
    "row": "Collateral adjustment | ( 3 ) | ( 14 ) | \u2014 | \u2014 | \u2014 | \u2014 | 57 | 15",
    "gold": "us-gaap:DerivativeLiabilitiesNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CollateralPledgedMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CollateralAdjustment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CollateralPledgedMember",
     "ok": false
    }
   },
   {
    "n": 110,
    "uid": "fintagging:fincl_subset:test:198",
    "value": "1922",
    "type": "monetaryItemType",
    "row": "Total | $ | 1,691 | $ | 227 | $ | 1,918 | $ | 1,466 | $ | 456 | $ | 1,922",
    "gold": "us-gaap:RestrictedCashAndInvestments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfOtherAssets1",
     "ok": false
    }
   },
   {
    "n": 111,
    "uid": "fintagging:fincl_subset:test:199",
    "value": "79",
    "type": "monetaryItemType",
    "row": "Net earnings | $ | 79 | $ | 102 | $ | 262",
    "gold": "us-gaap:IncreaseDecreaseInReceivables",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetEarnings",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetEarnings",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetEarnings",
     "ok": false
    }
   },
   {
    "n": 112,
    "uid": "fintagging:fincl_subset:test:2",
    "value": "491",
    "type": "monetaryItemType",
    "row": "Total noncurrent regulatory assets | $ | 2,060 | $ | 1,874 | $ | 673 | $ | 598 | $ | 491 | $ | 395 | $ | 458 | $ | 439",
    "gold": "us-gaap:RegulatoryAssetsNoncurrent",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssetsNoncurrent",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalNoncurrentRegulatoryAssetsAndLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssetsNoncurrent",
     "ok": true
    }
   },
   {
    "n": 113,
    "uid": "fintagging:fincl_subset:test:20",
    "value": "6",
    "type": "monetaryItemType",
    "row": "2024 | $ | 6 | $ | 4 | $ | 7 | $ | 3",
    "gold": "us-gaap:ValuationAllowancesAndReservesBalance",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TaxYear2024Member",
     "ok": false
    }
   },
   {
    "n": 114,
    "uid": "fintagging:fincl_subset:test:200",
    "value": "2985",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncreaseDecreaseInPrepaidDeferredExpenseAndOtherAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 115,
    "uid": "fintagging:fincl_subset:test:201",
    "value": "1169.9",
    "type": "monetaryItemType",
    "row": "Deferred Income Taxes | 1,175.8 | 1,169.9",
    "gold": "us-gaap:DeferredIncomeTaxLiabilitiesNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredIncomeTaxesAndTaxCredits",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DeferredTaxLiability",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DeferredIncomeTaxesAndOtherLiabilitiesNoncurrent",
     "ok": false
    }
   },
   {
    "n": 116,
    "uid": "fintagging:fincl_subset:test:202",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Goodwill from acquisitions | 38 | \u2014 | 38",
    "gold": "us-gaap:GoodwillAcquiredDuringPeriod",
    "gold_rank": 32,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Goodwill",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaaprepiduationOfGoodwill",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GoodwillGross",
     "ok": false
    }
   },
   {
    "n": 117,
    "uid": "fintagging:fincl_subset:test:203",
    "value": "33606",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:NetCashProvidedByUsedInOperatingActivities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 118,
    "uid": "fintagging:fincl_subset:test:204",
    "value": "19.3",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:LesseeOperatingLeaseLiabilityUndiscountedExcessAmount",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 119,
    "uid": "fintagging:fincl_subset:test:205",
    "value": "73",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsOfDividendsCommonStock",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 120,
    "uid": "fintagging:fincl_subset:test:206",
    "value": "17",
    "type": "monetaryItemType",
    "row": "DSM | 17 | 1 | \u2014 | \u2014 | 7 | \u2014 | 10 | 1",
    "gold": "us-gaap:RegulatoryLiabilityCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromLoanOriginations1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OperatingCycle1",
     "ok": false
    }
   },
   {
    "n": 121,
    "uid": "fintagging:fincl_subset:test:207",
    "value": "16198",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:TreasuryStockCommonValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 122,
    "uid": "fintagging:fincl_subset:test:208",
    "value": "1996725",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsToAcquireAvailableForSaleSecuritiesDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryAsset",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 123,
    "uid": "fintagging:fincl_subset:test:209",
    "value": "1369",
    "type": "monetaryItemType",
    "row": "Other current liabilities | 1,369 | 1,348",
    "gold": "us-gaap:OtherAccruedLiabilitiesCurrent",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentLiabilitiesOtherCurrentLiabilities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherCurrentLiabilitiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherCurrentLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherCurrentLiabilitiesCurrent",
     "ok": false
    }
   },
   {
    "n": 124,
    "uid": "fintagging:fincl_subset:test:211",
    "value": "18.8",
    "type": "monetaryItemType",
    "row": "Fair Value of Restricted Stock Units Vested | $ | 25.9 | $ | 18.8 | $ | 17.8",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsVestedInPeriodTotalFairValue",
    "gold_rank": 49,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ScheduleOfNonvestedRestrictedStockUnitsActivityTableTextBlock",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap FairValueOfRestrictedStockUnitsVested",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueOfAssetsAcquired",
     "ok": false
    }
   },
   {
    "n": 125,
    "uid": "fintagging:fincl_subset:test:212",
    "value": "1.4",
    "type": "monetaryItemType",
    "row": "Bad Debt Expense | 1.4 | 1.3 | 1.9",
    "gold": "us-gaap:ProvisionForDoubtfulAccounts",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Bad_DebtExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BadDebtExpense",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.BadDebtExpense",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BadDebtExpense",
     "ok": false
    }
   },
   {
    "n": 126,
    "uid": "fintagging:fincl_subset:test:213",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Securitized Assets | ( 133.4 ) | ( 26.5 ) | \u2014 | ( 25.7 ) | \u2014 | \u2014 | \u2014 | ( 81.1 )",
    "gold": "us-gaap:DeferredTaxAssetsValuationAllowance",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SecuritizedAssetsAndAnyOtherFinancialAssetsManagedTogetherLineItems",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:SecuritizedAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SecuritizedAssetsAndAnyOtherFinancialAssetsManagedTogetherLineItems",
     "ok": false
    }
   },
   {
    "n": 127,
    "uid": "fintagging:fincl_subset:test:214",
    "value": "2579.1",
    "type": "monetaryItemType",
    "row": "Junior Subordinated Notes | 2025-2054 | 5.67 % | 3.88%-7.05% | 2.03%-5.70% | 2,579.1 | 2,388.1",
    "gold": "us-gaap:JuniorSubordinatedNotes",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:NotesPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SubordinatedDebt",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.LongTermDebtDueAfterOneYearOrTheOperatingCycle",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:JuniorSubordinatedNotes",
     "ok": true
    }
   },
   {
    "n": 128,
    "uid": "fintagging:fincl_subset:test:215",
    "value": "1000328",
    "type": "sharesItemType",
    "row": "Outstanding as of December 31, 2024 | 1,000,328 | $ | 223.91",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsNonvestedNumber",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockOutstandingAmount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfSharesOutstanding",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap OutstandingCommonStockShares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharesOutstanding",
     "ok": false
    }
   },
   {
    "n": 129,
    "uid": "fintagging:fincl_subset:test:216",
    "value": "14133",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ProceedsFromSaleOfProductiveAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 130,
    "uid": "fintagging:fincl_subset:test:217",
    "value": "7597",
    "type": "monetaryItemType",
    "row": "Leasehold improvements | 8,017 | 7,597",
    "gold": "us-gaap:PropertyPlantAndEquipmentGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentRealEstateOtherAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LeaseholdImprovementsGross",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:rightsOfUseAssetsNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LeaseholdImprovementsGross",
     "ok": false
    }
   },
   {
    "n": 131,
    "uid": "fintagging:fincl_subset:test:218",
    "value": "64285",
    "type": "monetaryItemType",
    "row": "Indianapolis, IN ( 80 %) (2) Indianapolis, IN ( 80 %) (2) | February 2024 | 64,285 | N/A | 5,126 | 59,159 | \u2014",
    "gold": "us-gaap:RealEstateInvestmentPropertyAtCost",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonShareIssued",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInReceivables",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Ltv80To100PercentMember",
     "ok": false
    }
   },
   {
    "n": 132,
    "uid": "fintagging:fincl_subset:test:219",
    "value": "2533.4",
    "type": "monetaryItemType",
    "row": "Goodwill | 2,500.8 | 2,533.4",
    "gold": "us-gaap:Goodwill",
    "gold_rank": 20,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapGoodwill",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Goodwill",
     "ok": true
    }
   },
   {
    "n": 133,
    "uid": "fintagging:fincl_subset:test:22",
    "value": "575",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossBeforeTaxPortionAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 134,
    "uid": "fintagging:fincl_subset:test:220",
    "value": "47727",
    "type": "monetaryItemType",
    "row": "Investment securities held-to-maturity | 47,727 | 41,906 | 5,354 | 36,552 | \u2014",
    "gold": "us-gaap:HeldToMaturitySecuritiesFairValue",
    "gold_rank": 11,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentSecuritiesHeldToMaturity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:HeldToMaturitySecurities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:HeldToMaturityInvestments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:HeldToMaturitySecurities",
     "ok": false
    }
   },
   {
    "n": 135,
    "uid": "fintagging:fincl_subset:test:221",
    "value": "197",
    "type": "monetaryItemType",
    "row": "2018 | 197 | 275 | 306 | 342 | 370 | 386 | 399 | Liability for Claims",
    "gold": "us-gaap:ShortdurationInsuranceContractsCumulativePaidClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Liability_for_Claims",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilityForClaimsAndClaimsAdjustmentExpense",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_LiabilityForClaims",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilityForClaimsAndClaimsAdjustmentExpenseTable",
     "ok": false
    }
   },
   {
    "n": 136,
    "uid": "fintagging:fincl_subset:test:222",
    "value": "0.1",
    "type": "monetaryItemType",
    "row": "2029 | 0.1 | \u2014",
    "gold": "us-gaap:LesseeOperatingLeaseLiabilityPaymentsDueYearFive",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItemValueRange001To010Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DisposalDate1",
     "ok": false
    }
   },
   {
    "n": 137,
    "uid": "fintagging:fincl_subset:test:223",
    "value": "5.8",
    "type": "percentItemType",
    "row": "Real Estate (b) | \u2014 | \u2014 | \u2014 | 239.3 | 239.3 | 5.8 | %",
    "gold": "us-gaap:DefinedBenefitPlanWeightedAverageAssetAllocations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RealEstateTable",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RealEstateDepreciationRate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RealEstateTable",
     "ok": false
    }
   },
   {
    "n": 138,
    "uid": "fintagging:fincl_subset:test:224",
    "value": "3261.7",
    "type": "monetaryItemType",
    "row": "Total Utility Solutions | $ | 3,600.7 | $ | 3,261.7 | $ | 2,871.1",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 139,
    "uid": "fintagging:fincl_subset:test:225",
    "value": "50.6",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FairValueNetDerivativeAssetLiabilityMeasuredOnRecurringBasisWithUnobservableInputs",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 140,
    "uid": "fintagging:fincl_subset:test:226",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Trimble County Unit 1 | 75.00 | % | $ | 464 | $ | 110 | $ | \u2014",
    "gold": "us-gaap:JointlyOwnedUtilityPlantOwnershipAmountOfConstructionWorkInProgress",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DistributionMadeToLimitedPartnerUnitDistribution",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DistributionsPerLimitedPartnershipUnitOutstanding",
     "ok": false
    }
   },
   {
    "n": 141,
    "uid": "fintagging:fincl_subset:test:227",
    "value": "97",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DerivativeFairValueOfDerivativeLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 142,
    "uid": "fintagging:fincl_subset:test:228",
    "value": "322",
    "type": "monetaryItemType",
    "row": "Net Income (a) | $ | 356 | $ | 312 | $ | 322",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": true
    }
   },
   {
    "n": 143,
    "uid": "fintagging:fincl_subset:test:229",
    "value": "1516",
    "type": "monetaryItemType",
    "row": "2018 | 440 | 919 | 1,169 | 1,330 | 1,440 | 1,516 | 1,578 | Liability for Claims",
    "gold": "us-gaap:ShortdurationInsuranceContractsCumulativePaidClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Liability_for_Claims",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilityForUnpaidClaimsAndClaimsAdjustmentExpenseLiabilityForUnpaidClaimsAndClaimsAdjustmentExpenseCurrentYear1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_LiabilityForClaims",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilityForUnpaidClaimsAndClaimsAdjustmentExpenseIncurredClaims1",
     "ok": false
    }
   },
   {
    "n": 144,
    "uid": "fintagging:fincl_subset:test:23",
    "value": "50",
    "type": "sharesItemType",
    "row": "None",
    "gold": "us-gaap:StockholdersEquityOtherShares",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Shares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharesItem",
     "ok": false
    }
   },
   {
    "n": 145,
    "uid": "fintagging:fincl_subset:test:230",
    "value": "43",
    "type": "monetaryItemType",
    "row": "Investment expenses | 47 | 44 | 43",
    "gold": "us-gaap:InvestmentIncomeInvestmentExpense",
    "gold_rank": 45,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CostsAndExpenses",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InvestmentExpenses",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherExpenses",
     "ok": false
    }
   },
   {
    "n": 146,
    "uid": "fintagging:fincl_subset:test:231",
    "value": "247.1",
    "type": "monetaryItemType",
    "row": "Total Net Income Attributable to ALLETE | $ 179.3 | $ 247.1 | $ 189.3",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAttributableToParentAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAttributableToParent",
     "ok": false
    }
   },
   {
    "n": 147,
    "uid": "fintagging:fincl_subset:test:232",
    "value": "5649",
    "type": "monetaryItemType",
    "row": "Total held-to-maturity securities (8)(12) Total held-to-maturity securities (8)(12) | $ | 47,727 | $ | 13 | $ | 5,834 | $ | 41,906 | $ | 57,117 | $ | 35 | $ | 5,649 | $ | 51,503",
    "gold": "us-gaap:HeldToMaturitySecuritiesAccumulatedUnrecognizedHoldingLoss",
    "gold_rank": 46,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:HeldToMaturitySecurities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:HeldToMaturityInvestments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:HeldToMaturitySecurities",
     "ok": false
    }
   },
   {
    "n": 148,
    "uid": "fintagging:fincl_subset:test:233",
    "value": "6679.1",
    "type": "monetaryItemType",
    "row": "TOTAL ASSETS | $ | 6,679.1 | $ | 6,914.0",
    "gold": "us-gaap:LiabilitiesAndStockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 149,
    "uid": "fintagging:fincl_subset:test:234",
    "value": "0.212",
    "type": "perShareItemType",
    "row": "Return of capital | \u200b \u200b | 0.712 | \u200b \u200b | 0.212 | \u200b \u200b | 0.095",
    "gold": "us-gaap:CommonStockDividendsPerShareCashPaid",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationAmount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PartnersCapitalAccountReturnOfCapital",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_ReturnOfCapitalPerCommonShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InvestmentCompanyTaxReturnOfCapitalDistributionPerShare",
     "ok": false
    }
   },
   {
    "n": 150,
    "uid": "fintagging:fincl_subset:test:235",
    "value": "3259",
    "type": "monetaryItemType",
    "row": "Non-interest income | 1,684 | 1,575 | 3,259",
    "gold": "us-gaap:NoninterestIncome",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NoninterestIncome",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetRevenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NoninterestIncome",
     "ok": true
    }
   },
   {
    "n": 151,
    "uid": "fintagging:fincl_subset:test:236",
    "value": "17",
    "type": "monetaryItemType",
    "row": "Inventories | 17",
    "gold": "us-gaap:BusinessCombinationRecognizedIdentifiableAssetsAcquiredAndLiabilitiesAssumedInventory",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Inventory",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInInventories",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InventoriesValuation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InventoriesMember",
     "ok": false
    }
   },
   {
    "n": 152,
    "uid": "fintagging:fincl_subset:test:237",
    "value": "1006090",
    "type": "monetaryItemType",
    "row": "Revenue | $ | 914,515 | $ | 837,547 | $ | 1,006,090",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Revenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredRevenueRevenueRecognized1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RevenueRecognitionRevenueReductions",
     "ok": false
    }
   },
   {
    "n": 153,
    "uid": "fintagging:fincl_subset:test:238",
    "value": "99.6",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 154,
    "uid": "fintagging:fincl_subset:test:239",
    "value": "790635",
    "type": "monetaryItemType",
    "row": "Mount Milligan | $ | 790,635 | $ | ( 462,412 ) | $ | 328,223",
    "gold": "us-gaap:MineralPropertiesGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    }
   },
   {
    "n": 155,
    "uid": "fintagging:fincl_subset:test:24",
    "value": "10.8",
    "type": "percentItemType",
    "row": "Effective income tax rate | ( 2.5 ) | % | 10.8 | % | 2.6 | %",
    "gold": "us-gaap:EffectiveIncomeTaxRateContinuingOperations",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpenseRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EffectiveIncomeTaxRateReconciliationChangeInEnactedTaxRate",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapEffectiveIncomeTaxRate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EffectiveIncomeTaxRateReconciliationTable",
     "ok": false
    }
   },
   {
    "n": 156,
    "uid": "fintagging:fincl_subset:test:240",
    "value": "144",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OciBeforeReclassificationsBeforeTaxAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 157,
    "uid": "fintagging:fincl_subset:test:241",
    "value": "57.2",
    "type": "monetaryItemType",
    "row": "Current Liabilities | $ | 20.1 | $ | 79.2 | $ | 30.7 | $ | 30.5 | $ | 24.4 | $ | 1,068.8 | $ | 54.7 | $ | 57.2",
    "gold": "us-gaap:LiabilitiesCurrent",
    "gold_rank": 26,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentLiabilities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesCurrent",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CurrentLiabilitiesDueWithinOneYear",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesCurrent",
     "ok": true
    }
   },
   {
    "n": 158,
    "uid": "fintagging:fincl_subset:test:242",
    "value": "62.35",
    "type": "perShareItemType",
    "row": "Outstanding as of December 31, 2023 | 174,971 | $ | 62.35 | $ | 30",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardOptionsOutstandingWeightedAverageExercisePrice",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfSharesOutstanding",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfSharesOutstandingBasic",
     "ok": false
    }
   },
   {
    "n": 159,
    "uid": "fintagging:fincl_subset:test:243",
    "value": "34.2",
    "type": "monetaryItemType",
    "row": "Municipal | 34.2 | 33.4 | 40.2",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MunicipalBondsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetCashProvidedByUsedInOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MunicipalBondsMember",
     "ok": false
    }
   },
   {
    "n": 160,
    "uid": "fintagging:fincl_subset:test:244",
    "value": "380.7",
    "type": "monetaryItemType",
    "row": "APCo | 380.7 | 365.1 | 345.1",
    "gold": "us-gaap:RelatedPartyTransactionAmountsOfTransaction",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromLoanOriginations1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesAssumed1",
     "ok": false
    }
   },
   {
    "n": 161,
    "uid": "fintagging:fincl_subset:test:245",
    "value": "794891",
    "type": "monetaryItemType",
    "row": "United States | \u2014 | 827,277 | 827,277 | \u2014 | 794,891 | 794,891",
    "gold": "us-gaap:MineralPropertiesNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NumberOfStatesInWhichEntityOperates",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashFlowsProvidedByOperatingActivities",
     "ok": false
    }
   },
   {
    "n": 162,
    "uid": "fintagging:fincl_subset:test:246",
    "value": "47.00",
    "type": "percentItemType",
    "row": "Paddy's Run Unit 13 & E.W. Brown Unit 5 | 47.00 | % | 46 | 26 | \u2014",
    "gold": "us-gaap:JointlyOwnedUtilityPlantProportionateOwnershipShare",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareholdersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DistributionMadeToLimitedPartnerUnitDistribution",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PercentageOfRevenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ReportingUnitPercentageOfFairValueInExcessOfCarryingAmount",
     "ok": false
    }
   },
   {
    "n": 163,
    "uid": "fintagging:fincl_subset:test:247",
    "value": "13302",
    "type": "monetaryItemType",
    "row": "> 60 to 80 | 5,326 | 3,012 | 3,986 | 927 | 44 | 7 | 13,302",
    "gold": "us-gaap:NotesReceivableGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PaymentsToAcquireHeldToMaturitySecurities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Ltv80To100PercentMember",
     "ok": false
    }
   },
   {
    "n": 164,
    "uid": "fintagging:fincl_subset:test:248",
    "value": "27",
    "type": "monetaryItemType",
    "row": "Increases for tax positions of prior years | 27 | 46 | 8",
    "gold": "us-gaap:UnrecognizedTaxBenefitsDecreasesResultingFromPriorPeriodTaxPositions",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnrecognizedTaxBenefitsIncreasesResultingFromPriorPeriodTaxPositions",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:IncreaseInProvisionForUnpaidTaxes",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxReconciliationPriorYearIncomeTaxes",
     "ok": false
    }
   },
   {
    "n": 165,
    "uid": "fintagging:fincl_subset:test:249",
    "value": "39610",
    "type": "monetaryItemType",
    "row": "Dividends payable | 41,164 | 39,610",
    "gold": "us-gaap:DividendsPayableCurrentAndNoncurrent",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DividendsPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DividendsPayableAmountPerShare",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DividendsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DividendsPayableCurrent",
     "ok": false
    }
   },
   {
    "n": 166,
    "uid": "fintagging:fincl_subset:test:25",
    "value": "37",
    "type": "monetaryItemType",
    "row": "Total subject to amortization | $ | 68 | $ | 40 | $ | 56 | $ | 37",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsAccumulatedAmortization",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalSubjectToAmortization",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesSubjectToCompromisePeriodIncreaseDecrease",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 167,
    "uid": "fintagging:fincl_subset:test:250",
    "value": "3418",
    "type": "monetaryItemType",
    "row": "Total Bond\u00a0& Specialty Insurance | 3,958 | 3,655 | 3,418",
    "gold": "us-gaap:PremiumsEarnedNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItemTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 168,
    "uid": "fintagging:fincl_subset:test:251",
    "value": "114649",
    "type": "sharesItemType",
    "row": "Effect of other dilutive securities | 114,649 | 126,108 | 84,753",
    "gold": "us-gaap:WeightedAverageNumberDilutedSharesOutstandingAdjustment",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationDilutedSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DilutiveSecuritiesEffectOnBasicEarningsPerShareOther",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NumberOfDilutedShares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DilutiveSecurities",
     "ok": false
    }
   },
   {
    "n": 169,
    "uid": "fintagging:fincl_subset:test:252",
    "value": "50.0",
    "type": "monetaryItemType",
    "row": "During the third quarter of 2024, we amended the existing master lease with Brookdale Senior Living Inc. (\u201cBrookdale\u201d) to extend the maturity date from December 2027 to December 2037. As part of the amendment, we agreed to provide up to $ 80.0 million in funding for capital expenditures on the facilities subject to the master lease (included in the table above). The annual rent under the lease will not be adjusted for fundings of capital expenditures in the aggregate amount of up to $ 30.0 million of the $ 80.0 million commitment. With respect to the remaining $ 50.0 million of the $ 80.0 million commitment, the annual rent under the lease will increase by the amount of each capital expenditure multiplied by 9.5 %.",
    "gold": "us-gaap:ContractualObligation",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromLeaseFinancing",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LesseeFinanceLeaseLeaseNotYetCommencedExistenceOfOptionToExtend",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CommitmentAndContingencies",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommitmentToExtendCredit",
     "ok": false
    }
   },
   {
    "n": 170,
    "uid": "fintagging:fincl_subset:test:253",
    "value": "0",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OciEquityMethodInvestmentTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 171,
    "uid": "fintagging:fincl_subset:test:254",
    "value": "680",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FairValueNetAssetLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 172,
    "uid": "fintagging:fincl_subset:test:255",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Cash and cash equivalents | $ | \u2014 | $ | \u2014 | $ | 146 | $ | 178 | $ | \u2014 | $ | \u2014 | $ | \u2014 | $ | \u2014 | $ | 146 | $ | 178",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountPayables",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsLineItems",
     "ok": false
    }
   },
   {
    "n": 173,
    "uid": "fintagging:fincl_subset:test:256",
    "value": "5877",
    "type": "sharesItemType",
    "row": "None",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsVestedInPeriod",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Shares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharesItem",
     "ok": false
    }
   },
   {
    "n": 174,
    "uid": "fintagging:fincl_subset:test:257",
    "value": "6.1",
    "type": "monetaryItemType",
    "row": "Liability Due Within One Year | 46.5 | 6.5 | \u2014 | 7.8 | 6.1 | 4.1 | 2.8 | 3.7",
    "gold": "us-gaap:FinanceLeaseLiabilityCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentLiabilities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ContractReceivableDueOneYearOrLess",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CurrentPortionOfLongTermDebtDueWithinOneYear",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ContractReceivableDueOneYearOrLess",
     "ok": false
    }
   },
   {
    "n": 175,
    "uid": "fintagging:fincl_subset:test:258",
    "value": "0.5",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Asset",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 176,
    "uid": "fintagging:fincl_subset:test:259",
    "value": "311.6",
    "type": "monetaryItemType",
    "row": "Total Regulatory Liabilities Currently Paying a Return | 198.6 | 311.6",
    "gold": "us-gaap:RegulatoryLiabilityNoncurrent",
    "gold_rank": 63,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalRegulatoryLiabilitiesCurrentlyPayingAReturn",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RegulatoryLiabilities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RegulatoryLiabilitiesCurrentlyPayingDividends",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryLiabilities",
     "ok": false
    }
   },
   {
    "n": 177,
    "uid": "fintagging:fincl_subset:test:26",
    "value": "401",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsToAcquireProductiveAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Cash",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 178,
    "uid": "fintagging:fincl_subset:test:261",
    "value": "182403",
    "type": "monetaryItemType",
    "row": "Income Before Income Taxes | $ | 214,672 | $ | 201,670 | $ | 182,403",
    "gold": "us-gaap:IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
    "gold_rank": 8,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Income_Before_Income_Taxes",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ResultsOfOperationsIncomeBeforeIncomeTaxes",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeBeforeIncomeTaxes",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ResultsOfOperationsIncomeBeforeIncomeTaxes",
     "ok": false
    }
   },
   {
    "n": 179,
    "uid": "fintagging:fincl_subset:test:262",
    "value": "332",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PensionAndOtherPostretirementBenefitsExpenseReversalOfExpenseNoncash",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 180,
    "uid": "fintagging:fincl_subset:test:264",
    "value": "10924",
    "type": "monetaryItemType",
    "row": "Current year | 10,924 | 10,852 | 9,406",
    "gold": "us-gaap:LiabilityForUnpaidClaimsAndClaimsAdjustmentExpenseClaimsPaidCurrentYear1",
    "gold_rank": 86,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountsReceivableNoncurrentOriginatedInCurrentFiscalYear",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccountsReceivableNoncurrent",
     "ok": false
    }
   },
   {
    "n": 181,
    "uid": "fintagging:fincl_subset:test:265",
    "value": "66.8",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:RevenueNotFromContractWithCustomer",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 182,
    "uid": "fintagging:fincl_subset:test:266",
    "value": "23539",
    "type": "monetaryItemType",
    "row": "Direct obligations | $ | 8,619 | $ | 8,625 | $ | 13,485 | $ | 13,474 | $ | 1,435 | $ | 1,426 | $ | \u2014 | $ | \u2014 | $ | 23,539 | $ | 23,525",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleAmortizedCostExcludingAccruedInterestAfterAllowanceForCreditLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalDirectIndebtedness",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DirectObligations",
     "ok": false
    }
   },
   {
    "n": 183,
    "uid": "fintagging:fincl_subset:test:267",
    "value": "826.5",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:LongTermDebtNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 184,
    "uid": "fintagging:fincl_subset:test:268",
    "value": "27",
    "type": "monetaryItemType",
    "row": "Other expense/(income) | 27",
    "gold": "us-gaap:OtherNonoperatingIncomeExpense",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementOtherExpenseIncome",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherNonoperatingIncomeExpenseMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherExpensesIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherExpenseMember",
     "ok": false
    }
   },
   {
    "n": 185,
    "uid": "fintagging:fincl_subset:test:269",
    "value": "8",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeDefinedBenefitPlansNetUnamortizedGainLossArisingDuringPeriodTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 186,
    "uid": "fintagging:fincl_subset:test:27",
    "value": "27.52",
    "type": "perShareItemType",
    "row": "Aggregate intrinsic value represents the difference between the exercise price of the options and the estimated fair value of our common stock. The intrinsic value of options exercised during the years ended December\u00a031, 2024, 2023, and 2022 was $ 887.3 million, $ 72.5 million, and $ 43.6 million, respectively. The weighted-average grant date fair value per share of options granted during the years ended December\u00a031, 2023 and 2022 was $ 15.67 and $ 27.52 , respectively. The total grant date fair value of options vested during the years ended December\u00a031, 2024, 2023, and 2022 was $ 34.8 million, $ 14.0 million, and $ 21.9 million, respectively.",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
    "gold_rank": 20,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationOptionGrantDateFairValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SharebasedCompensationArrangementBySharebasedPaymentAwardOptionsVestedAndExpectedToVestExercisableWeightedAverageGrantDateFairValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapGrantDateFairValuePerShareOfOptions",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardOptionsWeightedAverageGrantDateFairValue",
     "ok": false
    }
   },
   {
    "n": 187,
    "uid": "fintagging:fincl_subset:test:270",
    "value": "40.1",
    "type": "monetaryItemType",
    "row": "2025 | $ | 341.5 | $ | 32.2 | $ | 42.3 | $ | 40.1 | $ | 31.6 | $ | 17.3 | $ | 20.7",
    "gold": "us-gaap:DefinedBenefitPlanExpectedFutureBenefitPaymentsNextTwelveMonths",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueAssetsLevel1ToLevel2TransfersAmount",
     "ok": false
    }
   },
   {
    "n": 188,
    "uid": "fintagging:fincl_subset:test:271",
    "value": "442853",
    "type": "monetaryItemType",
    "row": "Net cash (used in) provided by investing activities | \u200b \u200b | ( 671,164 ) | \u200b \u200b | ( 770 ) | \u200b \u200b | 442,853",
    "gold": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowsFromInvestingActivities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetCashProvidedByUsedInOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
     "ok": true
    }
   },
   {
    "n": 189,
    "uid": "fintagging:fincl_subset:test:272",
    "value": "245",
    "type": "monetaryItemType",
    "row": "Deferred income taxes and investment tax credits (b) | ( 17 ) | 46 | 48 | 77 | 245 | 322",
    "gold": "us-gaap:DeferredIncomeTaxesAndTaxCredits",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxesDeferred",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredIncomeTaxesAndTaxCredits",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_DeferredTaxLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DeferredIncomeTaxesAndTaxCredits",
     "ok": true
    }
   },
   {
    "n": 190,
    "uid": "fintagging:fincl_subset:test:273",
    "value": "4",
    "type": "monetaryItemType",
    "row": "Benefits earned | 111 | 104 | 5 | 4 | 116 | 108",
    "gold": "us-gaap:DefinedBenefitPlanActuarialGainLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PremiumsEarnedNet",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_BenefitsEarned",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccruedEmployeeBenefitsCurrent",
     "ok": false
    }
   },
   {
    "n": 191,
    "uid": "fintagging:fincl_subset:test:274",
    "value": "2.0",
    "type": "monetaryItemType",
    "row": "Includes $ 2.6 billion and $ 2.0 billion of single-family loans that were in the process of foreclosure as of December\u00a031, 2024 and December 31, 2023, respectively.",
    "gold": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:LoansInProcessOfForeclosure",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
     "ok": true
    }
   },
   {
    "n": 192,
    "uid": "fintagging:fincl_subset:test:275",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Unsecured letter of credit facility, expiring June 2025 (a) Unsecured letter of credit facility, expiring June 2025 (a) | 175 | \u2014 | \u2014 | 175",
    "gold": "us-gaap:LineOfCredit",
    "gold_rank": 83,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancialStandbyLetterOfCreditMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CommitmentAndLineOfCreditFacility",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LineOfCreditFacilityTable",
     "ok": false
    }
   },
   {
    "n": 193,
    "uid": "fintagging:fincl_subset:test:276",
    "value": "two",
    "type": "integerItemType",
    "row": "We present two reportable segments: Regulated Operations and ALLETE Clean Energy. Our segments were determined in accordance with the guidance on segment reporting. We measure performance of our operations through budgeting and monitoring of contributions to consolidated net income by each business segment.",
    "gold": "us-gaap:NumberOfReportableSegments",
    "gold_rank": 5,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:SegmentRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NumberOfReportableSegments",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NumberOfReportableSegments",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NumberOfReportableSegments",
     "ok": true
    }
   },
   {
    "n": 194,
    "uid": "fintagging:fincl_subset:test:277",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "NQ Fund III | \u2014 | 5",
    "gold": "us-gaap:Assets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RecordedUnconditionalPurchaseObligationAmountOfMaturitiesAndSinkingFundRequirements",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MutualFundMember",
     "ok": false
    }
   },
   {
    "n": 195,
    "uid": "fintagging:fincl_subset:test:279",
    "value": "58.4",
    "type": "monetaryItemType",
    "row": "Gain on Arbitration Award (d) Gain on Arbitration Award (d) | \u2014 | 58.4 | \u2014",
    "gold": "us-gaap:OtherNonoperatingIncomeExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:GainOnArbitrationAward",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GainLossOnDispositionOfAssets",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GainOnArbitration",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GainOnSaleOfInvestments",
     "ok": false
    }
   },
   {
    "n": 196,
    "uid": "fintagging:fincl_subset:test:28",
    "value": "8",
    "type": "monetaryItemType",
    "row": "Other | 2 | 5 | 8",
    "gold": "us-gaap:PaymentsForProceedsFromOtherInvestingActivities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Other_8",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueEquityLevel1ToLevel2TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    }
   },
   {
    "n": 197,
    "uid": "fintagging:fincl_subset:test:280",
    "value": "155.4",
    "type": "monetaryItemType",
    "row": "Regulatory Asset for Under-Recovered Fuel Costs | 148.1 | 155.4",
    "gold": "us-gaap:RegulatoryAssetsCurrent",
    "gold_rank": 87,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RegulatoryAssetForUnderRecoveredFuelCosts",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredFuelCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RegulatoryAsset",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssetAbstract",
     "ok": false
    }
   },
   {
    "n": 198,
    "uid": "fintagging:fincl_subset:test:281",
    "value": "534721",
    "type": "monetaryItemType",
    "row": "Services | $ | 614,914 | $ | 584,454 | $ | 534,721",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RevenueRecognitionServicesLicensingFees",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RevenueRecognitionSalesOfServices",
     "ok": false
    }
   },
   {
    "n": 199,
    "uid": "fintagging:fincl_subset:test:282",
    "value": "\u2014\u00a0million",
    "type": "monetaryItemType",
    "row": "As of December\u00a031, 2024 and 2023, the Company had open Service Contract Hedging contracts to hedge certain forecasted foreign currency cash flow transactions occurring in 2025 and 2024 with notional amounts totaling $ 108 million and $ 121 million, respectively. For accounting purposes these hedges are considered highly effective. As of December\u00a031, 2024 and 2023, the Company had recorded gross unrealized gains (losses) of $ \u2014\u00a0million and $( 2 ) million, and $ 2 million and $ \u2014 million, respectively, related to these contracts. Upon expiration of the hedge instruments in 2024, the Company reclassified the unrealized holding gains and losses on the derivative instruments included in AOCI into earnings. The unrealized gains (losses) are included in other current assets and other current liabilities on the accompanying consolidated balance sheets as of December\u00a031, 2024 and 2023.",
    "gold": "us-gaap:ForeignCurrencyTransactionGainBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevaluationOfDerivativeLiabilitiesAndAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnrealizedGainLossOnDerivativesAndCommodityContracts",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DerivativeAndHedgingGainsLossesUnrealized",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UnrealizedGainLossOnDerivativesAndCommodityContracts",
     "ok": false
    }
   },
   {
    "n": 200,
    "uid": "fintagging:fincl_subset:test:283",
    "value": "79.96",
    "type": "perShareItemType",
    "row": "Granted | 614 | 79.96",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:StockGrantedDuringPeriodValueSharebasedCompensation",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:StockGrantedDuringPeriodValueSharebasedCompensation",
     "ok": false
    }
   },
   {
    "n": 201,
    "uid": "fintagging:fincl_subset:test:284",
    "value": "64",
    "type": "monetaryItemType",
    "row": "Derivatives accounted for as net investment hedges | 3,726 | 45 | 64 | 3,200 | 9 | 215",
    "gold": "us-gaap:DerivativeFairValueOfDerivativeLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowsFromInvestingActivities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AmountOfIneffectivenessOnNetInvestmentHedges",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Derivative Instruments Net Investment Hedge Components",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetInvestmentHedgeDerivativesAtFairValueNet",
     "ok": false
    }
   },
   {
    "n": 202,
    "uid": "fintagging:fincl_subset:test:285",
    "value": "229519",
    "type": "monetaryItemType",
    "row": "\u200b \u200b | $ | 229,519 | $ | 206,433",
    "gold": "us-gaap:PrepaidExpenseAndOtherAssetsCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 203,
    "uid": "fintagging:fincl_subset:test:286",
    "value": "187",
    "type": "monetaryItemType",
    "row": "Total comprehensive income | $ | 187 | $ | 358 | $ | 301",
    "gold": "us-gaap:ComprehensiveIncomeNetOfTax",
    "gold_rank": 8,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ComprehensiveIncomeMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap ComprehensiveIncomeNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ComprehensiveIncomeMember",
     "ok": false
    }
   },
   {
    "n": 204,
    "uid": "fintagging:fincl_subset:test:287",
    "value": "2045.4",
    "type": "monetaryItemType",
    "row": "Total Revenues | $ | 11,596.6 | $ | 5,907.7 | $ | 1,950.8 | $ | 2,045.4 | $ | 183.1 | $ | ( 1,962.3 ) | $ | 19,721.3",
    "gold": "us-gaap:Revenues",
    "gold_rank": 80,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    }
   },
   {
    "n": 205,
    "uid": "fintagging:fincl_subset:test:288",
    "value": "five",
    "type": "integerItemType",
    "row": "On March 27, 2020 , we entered into five forward starting swaps totaling $ 400 million, indexed to 3-month LIBOR, that were issued at a weighted average fixed rate of approximately 0.8675 % and were subsequently designated as cash flow hedges of interest rate risk associated with interest payments on a forecasted issuance of fixed rate long-term debt, initially expected to occur within the next five years . The swaps had an effective date of August 1, 2023 and an expiration date of August 1, 2033 . In conjunction with the October 2020 issuance of $ 700 million of 3.375 % Senior Notes due 2031 and the March 2021 issuance of $ 700 million aggregate principal amount of our 3.25 % Senior Notes due 2033 , we applied hedge accounting for these five forward starting swaps and began amortization. Simultaneously, we re-designated these swaps in new cash flow hedging relationships of interest rate risk associated with interest payments on another forecasted issuance of long-term debt. We were hedging our exposure to the variability in future cash flows for forecasted transactions over a maximum period of 46 months (excluding forecasted transactions related to the payment of variable interest on existing financial instruments). As a result of these transactions, the aggregate unrealized gain of $ 41.2 million ($ 9.5 million gain related to the October 2020 issuance and $ 31.7 million gain related to the March 2021 issuance) included within accumulated other comprehensive income at the time of the bond issuances is being ratably reclassified as a reduction to interest expense, net over 10 years. On May 30, 2023, the five forward starting swaps were terminated, and Omega received a net cash settlement of $ 92.6 million from the swap counterparties. The incremental $ 51.4 million of gains related to the forward swaps, recorded in accumulated other comprehensive income, were frozen at the time of termination and will be recognized ratably over 10 years in earnings when the next qualifying debt issuance occurs. Consistent with our accounting policy and historical practice, the $ 92.6 million net cash settlement from the forward swap termination is reflected within net cash used in financing activities in the Consolidated Statements of Cash Flows.",
    "gold": "us-gaap:DerivativeNumberOfInstrumentsHeld",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestRateHedgeEffectiveness",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnrealizedGainLossOnInterestRateCashFlowHedgesPretaxAccumulatedOtherComprehensiveIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NumberOfDerivativeContracts",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestRateCashFlowHedgeGainLossReclassifiedToEarningsNet",
     "ok": false
    }
   },
   {
    "n": 206,
    "uid": "fintagging:fincl_subset:test:289",
    "value": "1703",
    "type": "monetaryItemType",
    "row": "Information systems and communications | 1,829 | 1,703 | 1,630",
    "gold": "us-gaap:CommunicationsAndInformationTechnology",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InformationSystemsAndCommunications",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DirectCommunicationsAndUtilitiesCosts",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap PropertyPlantAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommunicationsAndInformationTechnology",
     "ok": true
    }
   },
   {
    "n": 207,
    "uid": "fintagging:fincl_subset:test:29",
    "value": "1.0",
    "type": "percentItemType",
    "row": "Finance leases | 4.6 | % | 4.0 | % | 2.4 | % | 5.8 | % | 5.4 | % | 1.0 | %",
    "gold": "us-gaap:FinanceLeaseWeightedAverageDiscountRatePercent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperationsPercentage",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinanceLeasesPortfolioSegmentMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-LeaseAssetsLeaseTermPercentageOfRemainingLeaseTerm",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseWeightedAverageRemainingLeaseTerm1",
     "ok": false
    }
   },
   {
    "n": 208,
    "uid": "fintagging:fincl_subset:test:290",
    "value": "30",
    "type": "monetaryItemType",
    "row": "State and political subdivisions | 30 | 30 | 26 | 26 | \u2014 | \u2014 | \u2014 | \u2014 | 56 | 56",
    "gold": "us-gaap:AvailableForSaleSecuritiesDebtMaturitiesWithinOneYearAmortizedCost",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CurrentStateAndLocalTaxExpenseBenefit",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MaturityUpTo30DaysMember",
     "ok": false
    }
   },
   {
    "n": 209,
    "uid": "fintagging:fincl_subset:test:291",
    "value": "1425",
    "type": "monetaryItemType",
    "row": "Asset-backed securities | \u2014 | \u2014 | \u2014 | \u2014 | 1,425 | \u2014 | ( 12 ) | 1,413 | Level 2",
    "gold": "us-gaap:AvailableForSaleDebtSecuritiesAmortizedCostBasis",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Level_2_Other_Available_for_Sale_Obligations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetBackedSecuritiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.AssetBackedSecurities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetBackedSecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 210,
    "uid": "fintagging:fincl_subset:test:292",
    "value": "240.1",
    "type": "monetaryItemType",
    "row": "Income Taxes, Net (a) | 219.3 | 240.1 | (c)",
    "gold": "us-gaap:RegulatoryLiabilityNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxesNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_IncomeTaxProvision",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaidNet",
     "ok": false
    }
   },
   {
    "n": 211,
    "uid": "fintagging:fincl_subset:test:293",
    "value": "1500",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsForRepurchaseOfPreferredStockAndPreferenceStock",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 212,
    "uid": "fintagging:fincl_subset:test:294",
    "value": "16",
    "type": "monetaryItemType",
    "row": "Other | 95 | ( 79 ) | 16",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherExpenses",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    }
   },
   {
    "n": 213,
    "uid": "fintagging:fincl_subset:test:295",
    "value": "314",
    "type": "monetaryItemType",
    "row": "Other intangibles | 314 | 306",
    "gold": "us-gaap:IntangibleAssetsNetExcludingGoodwill",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OtherIntangibles",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:IntangibleAssetsLessAmortized",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    }
   },
   {
    "n": 214,
    "uid": "fintagging:fincl_subset:test:297",
    "value": "967",
    "type": "monetaryItemType",
    "row": "Foreign exchange forwards/options | 967 | 952 | 52 | 1 | 2 | 31 | (CF/NI) | 15 | 15",
    "gold": "us-gaap:DerivativeNotionalAmount",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowFromDerivatives",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ForeignExchangeForwardMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ForeignExchangeForwardOrOptionContract",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ForeignExchangeForwardMember",
     "ok": false
    }
   },
   {
    "n": 215,
    "uid": "fintagging:fincl_subset:test:298",
    "value": "34",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DeferredTaxAssetsTaxDeferredExpenseReservesAndAccruals",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 216,
    "uid": "fintagging:fincl_subset:test:299",
    "value": "290",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherCostAndExpenseOperating",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 217,
    "uid": "fintagging:fincl_subset:test:3",
    "value": "21.6",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossCashFlowHedgeGainLossAfterReclassificationTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 218,
    "uid": "fintagging:fincl_subset:test:30",
    "value": "513484609",
    "type": "sharesItemType",
    "row": "WEIGHTED AVERAGE NUMBER OF DILUTED AEP COMMON SHARES OUTSTANDING | 531,337,703 | 520,206,258 | 513,484,609",
    "gold": "us-gaap:WeightedAverageNumberOfDilutedSharesOutstanding",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:WeightedAverageNumberOfDilutedCommonSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfDilutedSharesOutstanding",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.WeightedAverageNumberOfDilutedAEPCCommonSharesOutstanding",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:WeightedAverageNumberOfDilutedSharesOutstanding",
     "ok": true
    }
   },
   {
    "n": 219,
    "uid": "fintagging:fincl_subset:test:300",
    "value": "0.2",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossReclassificationAdjustmentFromAOCIPensionAndOtherPostretirementBenefitPlansForNetGainLossNetOfTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueAmounts",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 220,
    "uid": "fintagging:fincl_subset:test:301",
    "value": "17",
    "type": "monetaryItemType",
    "row": "Transfers from Level 3 into Level 2 | \u2014 | 74 | \u2014 | 74 | 17 | \u2014 | \u2014 | 17",
    "gold": "us-gaap:FairValueNetDerivativeAssetLiabilityMeasuredOnRecurringBasisUnobservableInputsReconciliationTransfersOutOfLevel3",
    "gold_rank": 29,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAdjustmentsOtherThanNetIncomeOrLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueAssetsLevel2ToLevel1TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Level3ToLevel2Transfers",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueMeasurementWithUnobservableInputsReconciliationLiabilityTransfersIntoLevel3",
     "ok": false
    }
   },
   {
    "n": 221,
    "uid": "fintagging:fincl_subset:test:302",
    "value": "721905",
    "type": "monetaryItemType",
    "row": "Gross profit | 625,794 | 601,241 | 721,905",
    "gold": "us-gaap:GrossProfit",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    }
   },
   {
    "n": 222,
    "uid": "fintagging:fincl_subset:test:303",
    "value": "79794000",
    "type": "monetaryItemType",
    "row": "In March 2022, the Company's Board of Directors authorized the repurchase of an additional $ 500,000,000 of the Company's common stock. Under this March 2022 program, the Company repurchased 1,682,000 shares at a cost of $ 87,314,000 in 2022, 1,723,000 shares at a cost of $ 79,794,000 in 2023, and 1,711,000 shares at a cost of $ 67,085,000 in 2024, leaving a remaining balance of $ 265,807,000 as of December 31, 2024. The 2023 repurchase included $ 446,000 of buyback Excise Tax in accordance with the Inflation Reduction Act of 2022.",
    "gold": "us-gaap:StockRedeemedOrCalledDuringPeriodValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockRepurchased",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PaymentsForRepurchaseOfCommonStock",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:BorrowedMoneyWithOriginalMaturityOfOneYearOrLess",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PaymentsForRepurchaseOfCommonStock",
     "ok": false
    }
   },
   {
    "n": 223,
    "uid": "fintagging:fincl_subset:test:304",
    "value": "662",
    "type": "monetaryItemType",
    "row": "2019 | 588 | 653 | 665 | 670 | 662 | 654 | 47 | 5,503",
    "gold": "us-gaap:ShortdurationInsuranceContractsIncurredClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate201908Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TaxYear2019Member",
     "ok": false
    }
   },
   {
    "n": 224,
    "uid": "fintagging:fincl_subset:test:305",
    "value": "1477837",
    "type": "monetaryItemType",
    "row": "Operating revenues | $ | 1,106,565 | $ | 371,272 | $ | 1,477,837",
    "gold": "us-gaap:Revenues",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    }
   },
   {
    "n": 225,
    "uid": "fintagging:fincl_subset:test:306",
    "value": "662.8",
    "type": "monetaryItemType",
    "row": "Other Operation | 728.2 | 662.8 | 621.0",
    "gold": "us-gaap:UtilitiesOperatingExpenseOperations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DisposalGroupIncludingDiscontinuedOperationRevenue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetCashProvidedByOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DisposalGroupIncludingDiscontinuedOperationOtherAssets",
     "ok": false
    }
   },
   {
    "n": 226,
    "uid": "fintagging:fincl_subset:test:307",
    "value": "100",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanFundedStatusOfPlan",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 227,
    "uid": "fintagging:fincl_subset:test:308",
    "value": "133.83",
    "type": "perShareItemType",
    "row": "Weighted average grant-date fair value of PSUs granted | \u200b \u200b | $ | 138.29 | \u200b \u200b | $ | 133.83 | \u200b \u200b | $ | 117.94",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
    "gold_rank": 9,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationGrantDateFairValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_Awarded_Accepted_Stock_Payouts_Unequaled",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharebasedCompensationArrangementBySharebasedPaymentAwardOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
     "ok": false
    }
   },
   {
    "n": 228,
    "uid": "fintagging:fincl_subset:test:309",
    "value": "10",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossPensionAndOtherPostretirementBenefitPlansAdjustmentBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 229,
    "uid": "fintagging:fincl_subset:test:31",
    "value": "213569",
    "type": "sharesItemType",
    "row": "Shares withheld to settle payroll tax liabilities related to vesting of shares held by employees | 216,523 | 213,569 | 204,191",
    "gold": "us-gaap:SharesPaidForTaxWithholdingForShareBasedCompensation",
    "gold_rank": 100,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SharesSubjectToMandatoryRedemptionSettlementTermsNumberOfShares",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-WithheldShares",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SharesSubjectToMandatoryRedemptionSettlementTermsNumberOfShares",
     "ok": false
    }
   },
   {
    "n": 230,
    "uid": "fintagging:fincl_subset:test:310",
    "value": "38",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossTaxPortionAttributableToParent1",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 231,
    "uid": "fintagging:fincl_subset:test:311",
    "value": "3.2",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:UnrealizedGainLossOnDerivatives",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 232,
    "uid": "fintagging:fincl_subset:test:312",
    "value": "2.680",
    "type": "perShareItemType",
    "row": "Total dividends paid | \u200b \u200b | $ | 2.680 | \u200b \u200b | $ | 2.680 | \u200b \u200b | $ | 2.680",
    "gold": "us-gaap:CommonStockDividendsPerShareCashPaid",
    "gold_rank": 25,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CommonStockDividendsPerShareCashPaid",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.DividendsAndDistributionsPaidPerCommonShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DividendsCommonStock",
     "ok": false
    }
   },
   {
    "n": 233,
    "uid": "fintagging:fincl_subset:test:313",
    "value": "51.0",
    "type": "percentItemType",
    "row": "51.0 | % | 33.5 | % | 7.0 | % | 2.5 | % | 0.7 | %",
    "gold": "us-gaap:ShortdurationInsuranceContractsHistoricalClaimsDurationYearOne",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Percentage",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PercentOfTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel2Member",
     "ok": false
    }
   },
   {
    "n": 234,
    "uid": "fintagging:fincl_subset:test:314",
    "value": "12.4",
    "type": "monetaryItemType",
    "row": "Invest Direct | 197 | 12.4",
    "gold": "us-gaap:StockIssuedDuringPeriodValueDividendReinvestmentPlan",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DirectOperatingCosts",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InvestmentsInSecurities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DirectOperatingCosts",
     "ok": false
    }
   },
   {
    "n": 235,
    "uid": "fintagging:fincl_subset:test:315",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Reported in net realized investment gains (losses) (1) Reported in net realized investment gains (losses) (1) Reported in net realized investment gains (losses) (1) | ( 1 ) | ( 5 ) | \u2014 | ( 6 )",
    "gold": "us-gaap:FairValueMeasurementWithUnobservableInputsReconciliationRecurringBasisAssetSales",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentIncomeAndExpenses",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RealizedInvestmentGainsLosses",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetRealizedGainLossFromInvestingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RealizedInvestmentGainsLosses",
     "ok": false
    }
   },
   {
    "n": 236,
    "uid": "fintagging:fincl_subset:test:316",
    "value": "2.6",
    "type": "monetaryItemType",
    "row": "Includes $ 2.6 billion and $ 2.0 billion of single-family loans that were in the process of foreclosure as of December\u00a031, 2024 and December 31, 2023, respectively.",
    "gold": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:LoansReceivableInForeclosure",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MortgageLoansInProcessOfForeclosureAmount",
     "ok": true
    }
   },
   {
    "n": 237,
    "uid": "fintagging:fincl_subset:test:317",
    "value": "3633",
    "type": "monetaryItemType",
    "row": "Total | $ | 856 | $ | 3,633 | $ | 2,966",
    "gold": "us-gaap:IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 238,
    "uid": "fintagging:fincl_subset:test:318",
    "value": "9.65",
    "type": "percentItemType",
    "row": "Minnesota Power\u2019s retail base rates through 2022 were based on a 2018 MPUC retail rate order that allowed for a 9.25 percent return on common equity and a 53.81 percent equity ratio. Interim rates were implemented in Minnesota Power\u2019s 2022 general rate case beginning in January 2022, and the resolution of Minnesota Power\u2019s 2022\u00a0general rate case changed the allowed return on equity to 9.65 percent and the equity ratio to 52.50 percent beginning October 1, 2023. (See",
    "gold": "us-gaap:PublicUtilitiesApprovedReturnOnEquityPercentage",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatement_PeriodicIncomeRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PublicUtilitiesApprovedReturnOnEquityPercentage",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ReturnOnEquity",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PublicUtilitiesApprovedReturnOnEquityPercentage",
     "ok": true
    }
   },
   {
    "n": 239,
    "uid": "fintagging:fincl_subset:test:319",
    "value": "46.2",
    "type": "monetaryItemType",
    "row": "Interest Cost | 46.2 | 3.6 | 7.4 | 5.4 | 4.7 | 2.4 | 2.9",
    "gold": "us-gaap:DefinedBenefitPlanInterestCost",
    "gold_rank": 23,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanInterestCost",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_InterestExpense",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestCostForPlantConstructionUsingIntermediaryPolicy",
     "ok": false
    }
   },
   {
    "n": 240,
    "uid": "fintagging:fincl_subset:test:32",
    "value": "287",
    "type": "monetaryItemType",
    "row": "Total | $ | 5,060 | $ | 287 | $ | 5,347",
    "gold": "us-gaap:VariableLeaseCost",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InvestmentCompanyTotalReturnMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 241,
    "uid": "fintagging:fincl_subset:test:320",
    "value": "1342",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:UnrecognizedTaxBenefitsDecreasesResultingFromPriorPeriodTaxPositions",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 242,
    "uid": "fintagging:fincl_subset:test:321",
    "value": "27.7",
    "type": "monetaryItemType",
    "row": "APCo (b)(e)(f) | 464.0 | 27.7 | 247.1 | ( 18.1 ) | 81.0 | 801.7",
    "gold": "us-gaap:AssetRetirementObligationAccretionExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItemValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceGuaranteedMinimumCreditingRateRangeFrom0200To0299Member",
     "ok": false
    }
   },
   {
    "n": 243,
    "uid": "fintagging:fincl_subset:test:322",
    "value": "29.0",
    "type": "monetaryItemType",
    "row": "Fair Value Hedging Instruments (a) Fair Value Hedging Instruments (a) Fair Value Hedging Instruments (a) Fair Value Hedging Instruments (a) | $ | 26.8 | $ | 29.0 | $ | ( 90.4 )",
    "gold": "us-gaap:DerivativeGainLossOnDerivativeNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInFairValueOfPriceRiskFairValueHedgingInstruments1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:FairValueHedgeGrossAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueHedgingInstruments",
     "ok": false
    }
   },
   {
    "n": 244,
    "uid": "fintagging:fincl_subset:test:323",
    "value": "2581",
    "type": "monetaryItemType",
    "row": "Gross margin | 2,581 | 3,170 | 3,073",
    "gold": "us-gaap:GrossProfit",
    "gold_rank": 25,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GrossProfit",
     "ok": true
    }
   },
   {
    "n": 245,
    "uid": "fintagging:fincl_subset:test:325",
    "value": "136",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:InvestmentIncomeInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 246,
    "uid": "fintagging:fincl_subset:test:326",
    "value": "2967.1",
    "type": "monetaryItemType",
    "row": "EARNINGS ATTRIBUTABLE TO AEP COMMON SHAREHOLDERS | $ | 2,967.1 | $ | 2,208.1 | $ | 2,307.2",
    "gold": "us-gaap:NetIncomeLossAvailableToCommonStockholdersDiluted",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsAttributableToCommonStockholders",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossFromContinuingOperationsAvailableToCommonShareholdersDiluted",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncomeAttributableToCommonShareholdersOfParent",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UndistributedEarningsLossAvailableToCommonShareholdersBasic",
     "ok": false
    }
   },
   {
    "n": 247,
    "uid": "fintagging:fincl_subset:test:327",
    "value": "82",
    "type": "monetaryItemType",
    "row": "Amounts include affiliated and nonaffiliated revenues.  The affiliated revenue for Generation & Marketing was $ 82 million.  The remaining affiliated amounts were immaterial.",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromAffiliatedParties",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RevenueRemainingPerformanceObligationExpectedTimingOfSatisfactionTable",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GenerationAndMarketingRevenuesFromAffiliates",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 248,
    "uid": "fintagging:fincl_subset:test:328",
    "value": "217537",
    "type": "sharesItemType",
    "row": "During the years ended December\u00a031, 2024, 2023 and 2022, 385,967 , 217,537 , and 151,028 shares of Class A common stock, respectively, were issued under the ESPP. The ESPP provides that the maximum number of shares of the Company\u2019s Class\u00a0A common stock made available for sale thereunder will be 3,686,671 , which number will be automatically increased on the first day of each calendar year commencing on January\u00a01, 2021 and ending on January\u00a01, 2029 in an amount equal to the lesser of (i) 1 % of the total number of shares of common stock outstanding on the last day of the immediately preceding fiscal year and (ii)\u00a0such number of shares of the Company\u2019s Class\u00a0A common stock as determined by the Company\u2019s board of directors. However, if on January\u00a01 of a calendar year the Company\u2019s board of directors has not either confirmed the 1 % described in clause (i)\u00a0or approved a lesser number of shares of the Company\u2019s Class\u00a0A common stock for such calendar year, the Company\u2019s board of directors will be deemed to have waived the automatic increase and no such increase will occur for such calendar year. The maximum number of shares available under the ESPP (and any share limitations thereunder, as applicable) will automatically be adjusted upon certain changes to the Company\u2019s capital structure. As of December\u00a031, 2024, there were 2,705,096 shares available for issuance under the ESPP.",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardSharesIssuedInPeriod",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockSharesOutstanding",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesIssued",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NumberOfSharesIssued",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesIssued",
     "ok": false
    }
   },
   {
    "n": 249,
    "uid": "fintagging:fincl_subset:test:329",
    "value": "2.1",
    "type": "monetaryItemType",
    "row": "Noncash Acquisitions Under Finance Leases | 1.5 | 2.1 | 2.8",
    "gold": "us-gaap:RightOfUseAssetObtainedInExchangeForFinanceLeaseLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:NoncashAcquisitionUnderFinanceLease",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NoncashOrPartNoncashAcquisitionsTable",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AcquisitionsOfOperatingLeasedProperties",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NoncashOrPartNoncashAcquisitionsTable",
     "ok": false
    }
   },
   {
    "n": 250,
    "uid": "fintagging:fincl_subset:test:33",
    "value": "296",
    "type": "monetaryItemType",
    "row": "Norway | 296 | 286",
    "gold": "us-gaap:NoncurrentAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValueInForeignCurrency",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 251,
    "uid": "fintagging:fincl_subset:test:330",
    "value": "448",
    "type": "monetaryItemType",
    "row": "Agency mortgage-related securities | $ 448 | ($ 6 ) | $ 2,198 | ($ 95 )",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleContinuousUnrealizedLossPositionLessThan12Months",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MortgageBackedSecuritiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AgencySecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 252,
    "uid": "fintagging:fincl_subset:test:331",
    "value": "620.2",
    "type": "monetaryItemType",
    "row": "Operating Lease Assets Operating Lease Assets | $ | 620.2 | $ | 77.6 | $ | 2.6 | $ | 73.7 | $ | 53.8 | $ | 69.9 | $ | 112.8 | $ | 126.3",
    "gold": "us-gaap:OperatingLeaseRightOfUseAsset",
    "gold_rank": 46,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeaseCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OperatingLeaseAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OperatingLeasedAssetsLineItems",
     "ok": false
    }
   },
   {
    "n": 253,
    "uid": "fintagging:fincl_subset:test:332",
    "value": "1838",
    "type": "monetaryItemType",
    "row": "Total | $ | 1,838 | $ | ( 689 ) | $ | 1,149",
    "gold": "us-gaap:IntangibleAssetsGrossExcludingGoodwill",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesTotalMember",
     "ok": false
    }
   },
   {
    "n": 254,
    "uid": "fintagging:fincl_subset:test:333",
    "value": "151093",
    "type": "monetaryItemType",
    "row": "Capital expenditures | \u200b \u200b | $ | 232,714 | \u200b \u200b | $ | 151,093 | \u200b \u200b | $ | 138,028 | \u200b \u200b | $ | 181,065 | \u200b \u200b | $ | 70,051 | \u200b \u200b | $ | 133,849 | \u200b \u200b | $ | 5,877 | \u200b \u200b | $ | 912,677 | \u200b \u200b",
    "gold": "us-gaap:SegmentExpenditureAdditionToLongLivedAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap CapitalExpenditures",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CapitalExpendituresIncurredButNotYetPaid",
     "ok": false
    }
   },
   {
    "n": 255,
    "uid": "fintagging:fincl_subset:test:334",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Contracts with Customers \u2013 Utility | $ 1,259.3 | \u2014 | $ 1,259.3 | \u2014 | $ 1,259.3",
    "gold": "us-gaap:CostOfGoodsAndServicesSold",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromContractWithCustomer",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-RevenueFromPrincipalSources",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueMeasurementWithUnobservableInputsReconciliationLiabilityTransfersIntoLevel3",
     "ok": false
    }
   },
   {
    "n": 256,
    "uid": "fintagging:fincl_subset:test:335",
    "value": "5336",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:Assets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryAsset",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 257,
    "uid": "fintagging:fincl_subset:test:336",
    "value": "5",
    "type": "monetaryItemType",
    "row": "Interest cost | 102 | 115 | 82 | 10 | 26 | 15 | 7 | 7 | 5",
    "gold": "us-gaap:DefinedBenefitPlanInterestCost",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestCostForPlantConstructionUsingIntermediaryPolicy",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_InterestExpense",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanInterestCost",
     "ok": true
    }
   },
   {
    "n": 258,
    "uid": "fintagging:fincl_subset:test:337",
    "value": "8692",
    "type": "monetaryItemType",
    "row": "Other mortgage-related guarantees | 8,692 | 8,692 | 161 | 28",
    "gold": "us-gaap:GuaranteeObligationsMaximumExposure",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GuaranteesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GuaranteesAndCommitments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GuaranteesMember",
     "ok": false
    }
   },
   {
    "n": 259,
    "uid": "fintagging:fincl_subset:test:338",
    "value": "6.0",
    "type": "monetaryItemType",
    "row": "As of December\u00a031, 2024, the Company had a total of $ 23.9 million of U.S. federal, state (net of federal benefit) and foreign tax credit carryforwards, available to offset future income taxes. As of December\u00a031, 2024, $ 1.9 million of the tax credits may be carried forward indefinitely while the remaining $ 22.0 million will begin to expire at various times in 2025 through 2053. As of December\u00a031, 2024, the Company had recorded tax benefits totaling $ 10.4 million for U.S. federal, state and foreign net operating loss carryforwards (\u201cNOLs\u201d). As of December\u00a031, 2024, $ 4.4 million of NOLs may be carried forward indefinitely while the remaining $ 6.0 million will begin to expire at various times in 2025 through 2054. The tax benefit related to a portion of these NOLs has been adjusted to reflect an \u201cownership change\u201d pursuant to Internal Revenue Code Section 382, which imposes an annual limitation on the utilization of pre-acquisition operating losses. The Company has recorded a net valuation allowance of $ 34.1 million on certain deferred tax assets including a portion of foreign and state tax credit carryforwards, capital loss carryforwards and NOLs that the Company anticipates will expire prior to utilization.",
    "gold": "us-gaap:DeferredTaxAssetsOperatingLossCarryforwards",
    "gold_rank": 26,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredTaxAssetsTaxCreditCarryforwards",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TaxCredits",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DeferredTaxAssetsOperatingLossCarryforwardsSubjectToExpiration",
     "ok": false
    }
   },
   {
    "n": 260,
    "uid": "fintagging:fincl_subset:test:339",
    "value": "7.1",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FinanceLeasePrincipalPayments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 261,
    "uid": "fintagging:fincl_subset:test:34",
    "value": "1250",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:AccumulatedDepreciationDepletionAndAmortizationPropertyPlantAndEquipment",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 262,
    "uid": "fintagging:fincl_subset:test:340",
    "value": "34",
    "type": "monetaryItemType",
    "row": "Contract liabilities as of December 31, 2022 | 34 | 23 | 5 | 6",
    "gold": "us-gaap:ContractWithCustomerLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ContractLiabilities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ContractWithCustomerLiabilityCumulativeCatchUpAdjustmentToRevenueModificationOfContract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.ContractLiabilitiesNetOfCurrentIncomeTaxLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ContractLiabilities",
     "ok": false
    }
   },
   {
    "n": 263,
    "uid": "fintagging:fincl_subset:test:341",
    "value": "151",
    "type": "monetaryItemType",
    "row": "Economic hedge forward contracts | Prepaid expenses and other current assets | $ | 324 | $ | 151 | Accrued expenses | $ | 211 | $ | 106",
    "gold": "us-gaap:DerivativeAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherCurrentAssetsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PrepaidExpensesAndOtherCurrentAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PrepaidExpensesAndOtherCurrentAssetsMember",
     "ok": false
    }
   },
   {
    "n": 264,
    "uid": "fintagging:fincl_subset:test:342",
    "value": "964348",
    "type": "monetaryItemType",
    "row": "Balance at December 31, 2024 | 110,357 | $ | 110 | $ | 964,348 | $ | 18,271 | $ | ( 406,092 ) | $ | 576,637",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ServicingAssetAtAmortizedValueBalance",
     "ok": false
    }
   },
   {
    "n": 265,
    "uid": "fintagging:fincl_subset:test:343",
    "value": "6",
    "type": "percentItemType",
    "row": "Of the total reinsurance recoverables at December\u00a031, 2024, $ 5.79 billion, or 88 %, were rated by A.M. Best Company, after deducting mandatory pools and associations and before allowances for estimated uncollectible reinsurance.\u00a0 The Company utilizes updated A.M. Best credit ratings on a quarterly basis when determining the allowance.  Of the total rated by A.M. Best Company, 94 % were rated A- or better. The remaining 12 % of reinsurance recoverables were comprised of the following: 6 % related to captive insurance companies and 6 % were balances from other companies not rated by A.M. Best Company. \u00a0Certain of the Company\u2019s reinsurance recoverables are collateralized by letters of credit, funds held or trust agreements.",
    "gold": "us-gaap:ConcentrationRiskPercentage1",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AllowanceForReinsurance",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ReinsuranceRecoverableCreditQualityIndicatorDateUpdated",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.PercentOfReceivablesOrOtherAccounts",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ReinsuranceRecoverables",
     "ok": false
    }
   },
   {
    "n": 266,
    "uid": "fintagging:fincl_subset:test:344",
    "value": "0.1",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DerivativeAssetsLiabilitiesAtFairValueNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 267,
    "uid": "fintagging:fincl_subset:test:345",
    "value": "2771770",
    "type": "monetaryItemType",
    "row": "Total 20- and 30-year or more, amortizing fixed-rate Total 20- and 30-year or more, amortizing fixed-rate | 296,160 | 239,808 | 362,827 | 803,546 | 594,070 | 475,359 | 2,771,770",
    "gold": "us-gaap:NotesReceivableGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FederalHomeLoanBankAdvancesFixedRate",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalLongTermDebt>LongTermDebtTotal",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FederalHomeLoanBankAdvancesFixedRate",
     "ok": false
    }
   },
   {
    "n": 268,
    "uid": "fintagging:fincl_subset:test:347",
    "value": "0.00",
    "type": "perShareItemType",
    "row": "None",
    "gold": "us-gaap:CommonStockNoParValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomePerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PerShareAmount",
     "ok": false
    }
   },
   {
    "n": 269,
    "uid": "fintagging:fincl_subset:test:348",
    "value": "4291",
    "type": "monetaryItemType",
    "row": "China | 4,694 | 4,291 | 4,439 | 4,575 | 4,435 | 4,794",
    "gold": "us-gaap:NoncurrentAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    }
   },
   {
    "n": 270,
    "uid": "fintagging:fincl_subset:test:349",
    "value": "605",
    "type": "monetaryItemType",
    "row": "2018 | 530 | 548 | 585 | 595 | 605 | 612 | 636 | 42 | 4,890",
    "gold": "us-gaap:ShortdurationInsuranceContractsIncurredClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingChangesAndErrorCorrectionsAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TaxYear2018Member",
     "ok": false
    }
   },
   {
    "n": 271,
    "uid": "fintagging:fincl_subset:test:35",
    "value": "37",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsOfDividends",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 272,
    "uid": "fintagging:fincl_subset:test:350",
    "value": "247",
    "type": "monetaryItemType",
    "row": "Total derivative assets | $ | 694 | $ | ( 447 ) | $ | 247 | $ | 1,197 | $ | ( 791 ) | $ | 406",
    "gold": "us-gaap:DerivativeAssetAfterOffsetSubjectToMasterNettingArrangement",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DerivativeAssets",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalDerivativeAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DerivativeAssets",
     "ok": false
    }
   },
   {
    "n": 273,
    "uid": "fintagging:fincl_subset:test:351",
    "value": "6.50",
    "type": "monetaryItemType",
    "row": "2001 Variable-rate (6) 2001 Variable-rate (6) | January 26, 2001 | 6.50 | 6.50 | 6.50 | 50.00 | 325 | March 31, 2003 | FMCCM",
    "gold": "us-gaap:PreferredStockValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:VariableRateAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InterestRate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:VariableRateAxis",
     "ok": false
    }
   },
   {
    "n": 274,
    "uid": "fintagging:fincl_subset:test:352",
    "value": "5.8",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanNetPeriodicBenefitCost",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 275,
    "uid": "fintagging:fincl_subset:test:353",
    "value": "48",
    "type": "monetaryItemType",
    "row": "Finance leases | 48 | 25 | 34",
    "gold": "us-gaap:RightOfUseAssetObtainedInExchangeForFinanceLeaseLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:FinanceLeases_Obligations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseLiability",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:MinimumLeasePayment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseLiability",
     "ok": false
    }
   },
   {
    "n": 276,
    "uid": "fintagging:fincl_subset:test:354",
    "value": "86403",
    "type": "monetaryItemType",
    "row": "Net cash provided by (used in) investing activities Net cash provided by (used in) investing activities | 86,403 | ( 183,451 ) | ( 236,919 )",
    "gold": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowFromInvestingActivities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.NetCashProvidedByUsedInInvestingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInInvestingActivities",
     "ok": true
    }
   },
   {
    "n": 277,
    "uid": "fintagging:fincl_subset:test:355",
    "value": "10",
    "type": "monetaryItemType",
    "row": "Service cost | $ | 10 | $ | 10 | $ | 13 | $ | 35 | $ | 35 | $ | 29",
    "gold": "us-gaap:DefinedBenefitPlanServiceCost",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ServiceCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:HostingArrangementServiceContractImplementationCostExpenseAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_ServiceCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanServiceCost",
     "ok": true
    }
   },
   {
    "n": 278,
    "uid": "fintagging:fincl_subset:test:356",
    "value": "10.0",
    "type": "monetaryItemType",
    "row": "Additions based on tax positions relating to the current year | 10.0 | 10.4 | 12.1",
    "gold": "us-gaap:UnrecognizedTaxBenefitsIncreasesResultingFromCurrentPeriodTaxPositions",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnrecognizedTaxBenefitsDecreasesResultingFromCurrentPeriodTaxPositions",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AdditionsToIncomeTaxAssetsOrLiabilitiesRelatedToCurrentPeriod",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UnrecognizedTaxBenefitsIncreasesResultingFromCurrentPeriodTaxPositions",
     "ok": true
    }
   },
   {
    "n": 279,
    "uid": "fintagging:fincl_subset:test:357",
    "value": "129038",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PreferredStockLiquidationPreferenceValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 280,
    "uid": "fintagging:fincl_subset:test:358",
    "value": "643",
    "type": "monetaryItemType",
    "row": "Deferred revenue (Note 3) | 643 | 679",
    "gold": "us-gaap:DeferredIncomeNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DeferredRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredRevenue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DeferredRevenueNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DeferredRevenue",
     "ok": false
    }
   },
   {
    "n": 281,
    "uid": "fintagging:fincl_subset:test:359",
    "value": "145.7",
    "type": "monetaryItemType",
    "row": "Estimated Present Value of Future Minimum Lease Payments | $ | 596.2 | $ | 56.5 | $ | 2.5 | $ | 67.7 | $ | 52.4 | $ | 60.7 | $ | 112.3 | $ | 145.7",
    "gold": "us-gaap:OperatingLeaseLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PresentValueOfFutureMinimumLeasePaymentsSaleLeasebackTransactions",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.EstimatedPresentValueOfFutureMinimumLeasePayments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PresentValueOfFutureMinimumLeasePaymentsSaleLeasebackTransactions",
     "ok": false
    }
   },
   {
    "n": 282,
    "uid": "fintagging:fincl_subset:test:36",
    "value": "253",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherNonoperatingIncomeExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 283,
    "uid": "fintagging:fincl_subset:test:360",
    "value": "20",
    "type": "percentItemType",
    "row": "Whirlpool China | 20 | % | $ | 191 | 20 | % | $ | 187",
    "gold": "us-gaap:EquityMethodInvestmentOwnershipPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsPercentage",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate201820Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DecliningBalanceDepreciationMethod20PercentMember",
     "ok": false
    }
   },
   {
    "n": 284,
    "uid": "fintagging:fincl_subset:test:362",
    "value": "1029321",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 285,
    "uid": "fintagging:fincl_subset:test:363",
    "value": "41",
    "type": "monetaryItemType",
    "row": "Product warranty accrual | 41 | 49",
    "gold": "us-gaap:DeferredTaxAssetsTaxDeferredExpenseReservesAndAccrualsWarrantyReserves",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentLiabilities_WarrantyReserves",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProductWarrantyAccrual",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ProductWarrantyAccrual",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProductWarrantyAccrual",
     "ok": false
    }
   },
   {
    "n": 286,
    "uid": "fintagging:fincl_subset:test:364",
    "value": "\u2014",
    "type": "percentItemType",
    "row": "Taxation on multinational operations | ( 5 ) | ( 3 ) | \u2014",
    "gold": "us-gaap:EffectiveIncomeTaxRateReconciliationGiltiPercent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EffectOfExchangeRateOnCashContinuingOperations",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DeferredTaxesOnUnremittedIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefitContinuingOperations",
     "ok": false
    }
   },
   {
    "n": 287,
    "uid": "fintagging:fincl_subset:test:365",
    "value": "1824",
    "type": "monetaryItemType",
    "row": "Total revenue | 1,824 | 5,144 | 1,767",
    "gold": "us-gaap:Revenues",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueRecognitionNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RevenueRemainingPerformanceObligationExpectedTimingOfSatisfactionPeriod1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RevenueNetOfRefunds",
     "ok": false
    }
   },
   {
    "n": 288,
    "uid": "fintagging:fincl_subset:test:366",
    "value": "19596",
    "type": "monetaryItemType",
    "row": "Total derivative instruments | 5 | 19,596 | 1 | ( 11,909 ) | 7,693",
    "gold": "us-gaap:DerivativeLiabilityFairValueGrossLiabilityIncludingNotSubjectToMasterNettingArrangement",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DerivativeInstrumentsAndHedges",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DerivativeFinancial InstrumentsLiabilitiesCurrent",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DerivativeInstrumentsAndHedges",
     "ok": false
    }
   },
   {
    "n": 289,
    "uid": "fintagging:fincl_subset:test:367",
    "value": "25000",
    "type": "monetaryItemType",
    "row": "Mount Milligan deferred liability (Note 7) | 25,000 | \u2014",
    "gold": "us-gaap:ContractWithCustomerLiabilityNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DeferredLiability",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DeferredCompensationLiabilityCurrent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DeferredTaxLiability",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DeferredCompensationLiabilityClassifiedNoncurrent",
     "ok": false
    }
   },
   {
    "n": 290,
    "uid": "fintagging:fincl_subset:test:368",
    "value": "3",
    "type": "monetaryItemType",
    "row": "Employer contribution | 6 | 7 | 6 | 3 | 9 | 19",
    "gold": "us-gaap:DefinedBenefitPlanContributionsByEmployer",
    "gold_rank": 34,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:EmployerContributions",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedContributionPlanEmployerDiscretionaryContributionAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_EmployerContributionsToDefinedBenefietPensionPlans",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedContributionPlanEmployerDiscretionaryContributionAmount",
     "ok": false
    }
   },
   {
    "n": 291,
    "uid": "fintagging:fincl_subset:test:369",
    "value": "52",
    "type": "monetaryItemType",
    "row": "Other U.S. debt securities | \u2014 | 52 | \u2014 | 52",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleExcludingAccruedInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentInAndDueToOtherInstitutions",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DebtSecuritiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherUSShareholdersEquityDebtSecurities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherDebtSecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 292,
    "uid": "fintagging:fincl_subset:test:37",
    "value": "88.5",
    "type": "monetaryItemType",
    "row": "Q4 | 6 | 1 | PA, NC | \u200b \u200b | 88.5 | (4) | 9.0 | %",
    "gold": "us-gaap:PaymentsToAcquireRealEstate",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItemValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ConcentrationRiskPercentage1",
     "ok": false
    }
   },
   {
    "n": 293,
    "uid": "fintagging:fincl_subset:test:370",
    "value": "2.90",
    "type": "perShareItemType",
    "row": "None",
    "gold": "us-gaap:CommonStockDividendsPerShareDeclared",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PerShareItemValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PerShareAmount",
     "ok": false
    }
   },
   {
    "n": 294,
    "uid": "fintagging:fincl_subset:test:371",
    "value": "13",
    "type": "monetaryItemType",
    "row": "Employer contributions | 10 | 13 | 14 | 16",
    "gold": "us-gaap:DefinedBenefitPlanAssetsTransferredToFromPlan",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:EmployerContributions",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanContributionsByEmployer",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_EmployerContributionsToMultiEmployerPlans",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanContributionsByEmployer",
     "ok": false
    }
   },
   {
    "n": 295,
    "uid": "fintagging:fincl_subset:test:372",
    "value": "20",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalentsPeriodIncreaseDecreaseExcludingExchangeRateEffect",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 296,
    "uid": "fintagging:fincl_subset:test:374",
    "value": "471074",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DeferredTaxLiabilitiesGoodwillAndIntangibleAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 297,
    "uid": "fintagging:fincl_subset:test:375",
    "value": "134.6",
    "type": "monetaryItemType",
    "row": "Benefit Obligation as of January 1, | $ | 849.5 | $ | 66.4 | $ | 134.6 | $ | 98.8 | $ | 85.9 | $ | 43.7 | $ | 53.7",
    "gold": "us-gaap:DefinedBenefitPlanBenefitObligation",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanBenefitObligation",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapBenefit Obligation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanBenefitObligation",
     "ok": true
    }
   },
   {
    "n": 298,
    "uid": "fintagging:fincl_subset:test:376",
    "value": "5765",
    "type": "monetaryItemType",
    "row": "Balance, December 31, 2022 | 256.4 | ( 70.7 ) | 3 | 10,895 | 3,334 | ( 7,740 ) | ( 727 ) | 5,765",
    "gold": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Total Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetLocationDomain",
     "ok": false
    }
   },
   {
    "n": 299,
    "uid": "fintagging:fincl_subset:test:377",
    "value": "4475",
    "type": "monetaryItemType",
    "row": "PPL Electric | 5,214 | 4,862 | 4,567 | 4,475",
    "gold": "us-gaap:DebtInstrumentFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInDeferredElectricCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ElectricGenerationTransmissionAndDistributionEquipmentMember",
     "ok": false
    }
   },
   {
    "n": 300,
    "uid": "fintagging:fincl_subset:test:378",
    "value": "8.8",
    "type": "monetaryItemType",
    "row": "Income Taxes, Net (a) | $ | 8.8 | $ | 8.7",
    "gold": "us-gaap:RegulatoryLiabilityNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxesNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaid",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_NetIncomeTaxProvision",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxesPaidNet",
     "ok": false
    }
   },
   {
    "n": 301,
    "uid": "fintagging:fincl_subset:test:379",
    "value": "386",
    "type": "monetaryItemType",
    "row": "Net cash provided by (used in) financing activities | 386 | 72 | ( 366 )",
    "gold": "us-gaap:NetCashProvidedByUsedInFinancingActivities",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowsFromFinancingActivities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInFinancingActivities",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetCashProvidedByUsedInFinancingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInFinancingActivities",
     "ok": true
    }
   },
   {
    "n": 302,
    "uid": "fintagging:fincl_subset:test:38",
    "value": "1964",
    "type": "monetaryItemType",
    "row": "Operating Revenues (a)(b) | $ | 8,462 | $ | 2,876 | $ | 1,648 | $ | 1,964",
    "gold": "us-gaap:Revenues",
    "gold_rank": 16,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-RevenueFromContractWithCustomerNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": true
    }
   },
   {
    "n": 303,
    "uid": "fintagging:fincl_subset:test:380",
    "value": "96.3",
    "type": "monetaryItemType",
    "row": "Transmission Revenues (c) | 673.2 | 1,924.6 | 184.6 | 40.6 | 96.3 | 42.1 | 172.1",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TransmissionRevenues",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 304,
    "uid": "fintagging:fincl_subset:test:381",
    "value": "60513",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:CostOfGoodsAndServicesSold",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 305,
    "uid": "fintagging:fincl_subset:test:382",
    "value": "31.8",
    "type": "monetaryItemType",
    "row": "Other Purchase Obligations (c) Other Purchase Obligations (c) | $ 31.8 | $ 9.6 | $ 10.3 | \u2014 | \u2014 | \u2014",
    "gold": "us-gaap:UnrecordedUnconditionalPurchaseObligationBalanceOnFirstAnniversary",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RecordedUnconditionalPurchaseObligation",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherPurchaseObligations",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RecordedUnconditionalPurchaseObligation",
     "ok": false
    }
   },
   {
    "n": 306,
    "uid": "fintagging:fincl_subset:test:383",
    "value": "40.52",
    "type": "perShareItemType",
    "row": "None",
    "gold": "us-gaap:EarningsPerShareBasic",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PerShareItemValue",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareBasic",
     "ok": true
    }
   },
   {
    "n": 307,
    "uid": "fintagging:fincl_subset:test:384",
    "value": "1.1",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FairValueNetDerivativeAssetLiabilityMeasuredOnRecurringBasisUnobservableInputsReconciliationGainLossIncludedInEarnings",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 308,
    "uid": "fintagging:fincl_subset:test:385",
    "value": "3389.4",
    "type": "monetaryItemType",
    "row": "Industrial Revenues (a) | 2,748.2 | 642.1 | \u2014 | \u2014 | \u2014 | ( 0.9 ) | 3,389.4",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap/RevenuesFromContractsWithCustomers",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 309,
    "uid": "fintagging:fincl_subset:test:386",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "> 80 to 90 | 856 | 338 | 103 | 7 | \u2014 | \u2014 | 1,304",
    "gold": "us-gaap:FinancingReceivableExcludingAccruedInterestYearThreeOriginatedTwoYearsBeforeCurrentFiscalYearWriteoff",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancingReceivableRecordedInvestment90DaysPastDueAndStillAccruing",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Maturity30To90DaysMember",
     "ok": false
    }
   },
   {
    "n": 310,
    "uid": "fintagging:fincl_subset:test:387",
    "value": "13.2",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ReclassificationFromAccumulatedOtherComprehensiveIncomeCurrentPeriodBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 311,
    "uid": "fintagging:fincl_subset:test:388",
    "value": "1.2",
    "type": "percentItemType",
    "row": "In March 2022, an operator (the \u201c1.2% Operator\u201d), representing 1.2 % of total revenue for the year ended December 31, 2022, did not pay its contractual amounts due under its lease agreement. In April 2022, the lease with the 1.2 % Operator was amended to allow the operator to apply its $ 2.0 million security deposit toward payment of March 2022 rent and to allow for a short-term rent deferral for April 2022 with regular rent payments required to resume in May 2022. The 1.2 % Operator paid contractual rent in May 2022, but it failed to pay the full contractual rent for June 2022 on a timely basis. We placed the 1.2 % Operator on a cash basis of revenue recognition during the second quarter of 2022 and wrote-off approximately $ 8.3 million of straight-line rent receivables. During the third and fourth quarters of 2022, the 1.2 % Operator made partial contractual rent payments totaling $ 4.0 million. As discussed above, we transitioned all 14 facilities previously include in the 1.2 % Operator\u2019s master lease to another operator during the first quarter of 2023.",
    "gold": "us-gaap:ConcentrationRiskPercentage1",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PercentageRent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RevenueFromContractWithCustomerNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentageRent",
     "ok": false
    }
   },
   {
    "n": 312,
    "uid": "fintagging:fincl_subset:test:389",
    "value": "2551",
    "type": "monetaryItemType",
    "row": "Net interest income | 2,899 | 2,740 | 2,551 | 24 | 19 | ( 7 ) | \u2014 | \u2014 | \u2014 | 2,923 | 2,759 | 2,544",
    "gold": "us-gaap:InterestIncomeExpenseNet",
    "gold_rank": 22,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestIncomeAndExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestIncomeMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetInterestIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestIncomeInterestEarningAsset",
     "ok": false
    }
   },
   {
    "n": 313,
    "uid": "fintagging:fincl_subset:test:39",
    "value": "8550",
    "type": "monetaryItemType",
    "row": "Homeowners and Other | 8,550 | 7,949 | 6,916",
    "gold": "us-gaap:PremiumsWrittenNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestAndOtherIncomeTextBlock",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherCostAndExpenseOperating",
     "ok": false
    }
   },
   {
    "n": 314,
    "uid": "fintagging:fincl_subset:test:390",
    "value": "3933",
    "type": "monetaryItemType",
    "row": "Balance at December 31, 2023 Balance at December 31, 2023 | 4,431 | 3,933 | 2,038 | 2,534 | 12,936",
    "gold": "us-gaap:Goodwill",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccountBalance",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetBalanceAtCertainDate",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceTable",
     "ok": false
    }
   },
   {
    "n": 315,
    "uid": "fintagging:fincl_subset:test:391",
    "value": "21.3",
    "type": "monetaryItemType",
    "row": "Current Assets | $ | 6.0 | $ | 79.3 | $ | 21.3 | $ | 14.2 | $ | 3.4 | $ | 1,118.3 | $ | 218.5 | $ | 40.2",
    "gold": "us-gaap:AssetsCurrent",
    "gold_rank": 35,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsCurrent",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Inventories",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsCurrent",
     "ok": true
    }
   },
   {
    "n": 316,
    "uid": "fintagging:fincl_subset:test:392",
    "value": "724.2",
    "type": "monetaryItemType",
    "row": "Taxes Other Than Income Taxes | 535.3 | 724.2 | 314.9 | 2.0 | 1,576.4 | 0.4 | 19.5 | 1,596.3",
    "gold": "us-gaap:UtilitiesOperatingExpenseTaxes",
    "gold_rank": 73,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TaxesOther",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TaxesOtherThanIncomeTaxes",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccrualForTaxesOtherThanIncomeTaxesCurrent",
     "ok": false
    }
   },
   {
    "n": 317,
    "uid": "fintagging:fincl_subset:test:393",
    "value": "nominal",
    "type": "monetaryItemType",
    "row": "The Registrants\u2019 policy is to fund pension costs by contributing amounts consistent with the provisions of the Pension Protection Act of 2006, and additional amounts when it deems appropriate.  In 2024, DTE Energy made a nominal contribution to the qualified pension plans.  In 2023 and 2022, DTE Gas transferred $ 50 million of non-represented qualified pension plan funds to DTE Electric in exchange for cash consideration.  In addition, DTE Energy anticipates a transfer of up to $ 25 million of non-represented qualified pension plan funds from DTE Gas to DTE Electric in 2025, subject to management discretion and any changes in financial market conditions.",
    "gold": "us-gaap:DefinedBenefitPlanContributionsByEmployer",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatement_NominalExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossFinalizationOfPensionAndNonPensionPostretirementPlanValuationNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ContributionsToDefinedBenefietPlans",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PensionCostsMember",
     "ok": false
    }
   },
   {
    "n": 318,
    "uid": "fintagging:fincl_subset:test:394",
    "value": "2",
    "type": "monetaryItemType",
    "row": "U.S. treasury securities U.S. treasury securities | Level 1 Level 1 | 5,979 | 2 | \u2014 | 5,981",
    "gold": "us-gaap:AvailableForSaleDebtSecuritiesAccumulatedGrossUnrealizedGainBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InvestmentAssetsLevel1",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:USTreasurySecuritiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:USTreasurySecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 319,
    "uid": "fintagging:fincl_subset:test:395",
    "value": "24",
    "type": "monetaryItemType",
    "row": "2025 | $ | 24",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsAmortizationExpenseYearFour",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 320,
    "uid": "fintagging:fincl_subset:test:396",
    "value": "2873",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:RepaymentsOfDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 321,
    "uid": "fintagging:fincl_subset:test:397",
    "value": "3904",
    "type": "monetaryItemType",
    "row": "Average outstanding during the year | 3,163 | 3,904 | 11,128 | 849",
    "gold": "us-gaap:ShorttermDebtAverageOutstandingAmount",
    "gold_rank": 12,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsAverageOutstanding",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsAverageOutstanding",
     "ok": false
    }
   },
   {
    "n": 322,
    "uid": "fintagging:fincl_subset:test:398",
    "value": "1010",
    "type": "monetaryItemType",
    "row": "State general obligation | 1,081 | \u2014 | 2 | 73 | 1,010",
    "gold": "us-gaap:AvailableForSaleSecuritiesDebtSecurities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueEquityLevel1ToLevel2TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Liabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:StateAndLocalTaxJurisdictionOtherMember",
     "ok": false
    }
   },
   {
    "n": 323,
    "uid": "fintagging:fincl_subset:test:399",
    "value": "1.7",
    "type": "monetaryItemType",
    "row": "2024 Trade Accounts Receivable | $ 1.6 | $ 1.4 | \u2014 | $ 1.3 | $ 1.7",
    "gold": "us-gaap:ValuationAllowancesAndReservesBalance",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountsReceivable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TradeAccountsReceivableMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TradeAccountsReceivable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TradeAccountsReceivableMember",
     "ok": false
    }
   },
   {
    "n": 324,
    "uid": "fintagging:fincl_subset:test:4",
    "value": "662.5",
    "type": "monetaryItemType",
    "row": "Generation Revenues | 662.5 | \u2014 | \u2014 | 111.3 | \u2014 | \u2014 | 773.8",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromSalesOrServices",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GenerationRevenues",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 325,
    "uid": "fintagging:fincl_subset:test:40",
    "value": "215",
    "type": "monetaryItemType",
    "row": "Fixed income securities | $ | 306 | $ | 6 | $ | 215 | $ | \u2014 | A | $ | 85",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FixedMaturitiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ShortTermInvestments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FixedIncomeSecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 326,
    "uid": "fintagging:fincl_subset:test:400",
    "value": "256",
    "type": "monetaryItemType",
    "row": "Other comprehensive income (loss) before reclassifications | \u200b \u200b | \u2014 | \u200b \u200b | \u2014 | \u200b \u200b | 256 | \u200b \u200b | 256",
    "gold": "us-gaap:OtherComprehensiveIncomeLossNetOfTaxPortionAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OtherComprehensiveIncomeBeforeReclassifications",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossBeforeReclassificationsBeforeTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_OtherComprehensiveIncomeLossBeforeReclassifications",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossBeforeReclassificationsBeforeTax",
     "ok": false
    }
   },
   {
    "n": 327,
    "uid": "fintagging:fincl_subset:test:401",
    "value": "3946",
    "type": "monetaryItemType",
    "row": "$ | 6,070 | $ | ( 2,427 ) | $ | 3,643 | $ | 6,035 | $ | ( 2,089 ) | $ | 3,946",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_EarningsPerShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenue",
     "ok": false
    }
   },
   {
    "n": 328,
    "uid": "fintagging:fincl_subset:test:402",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Less current portion of Long-term Debt | \u2014 | \u2014",
    "gold": "us-gaap:LongTermDebtCurrent",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:LongTermDebt",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LongTermDebtNoncurrent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_LongTermDebtLessCurrentPortion",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LongTermDebtCurrent",
     "ok": true
    }
   },
   {
    "n": 329,
    "uid": "fintagging:fincl_subset:test:403",
    "value": "476",
    "type": "monetaryItemType",
    "row": "Provision (benefit) for credit losses | 476 | ( 872 ) | 1,841",
    "gold": "us-gaap:ProvisionForLoanLeaseAndOtherLosses",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ProvisionForCreditLosses",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProvisionForLoanLossesExpensed",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AllowanceForCreditLosses",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProvisionForOtherCreditLosses",
     "ok": false
    }
   },
   {
    "n": 330,
    "uid": "fintagging:fincl_subset:test:404",
    "value": "644.8",
    "type": "monetaryItemType",
    "row": "AEP | Louisiana | 644.8 | NA",
    "gold": "us-gaap:OperatingLossCarryforwards",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 331,
    "uid": "fintagging:fincl_subset:test:405",
    "value": "50",
    "type": "monetaryItemType",
    "row": ". We utilized the relief from royalty method under the income approach to estimate the fair values and recorded non-cash impairment losses of $ 50 million in our North America segment and $ 17 million in our International Developed Markets segment, consistent with ownership of the trademarks. The impairment of these brands was primarily due to reduced revenue growth assumptions.",
    "gold": "us-gaap:ImpairmentOfIntangibleAssetsIndefinitelivedExcludingGoodwill",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ImpairmentIntangibleAssetSegmentExtensibleEnumeration",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ImpairmentLossOnLongLivedAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ImpairmentIntangibleAssetSegmentExtensibleEnumeration",
     "ok": false
    }
   },
   {
    "n": 332,
    "uid": "fintagging:fincl_subset:test:406",
    "value": "5.3",
    "type": "percentItemType",
    "row": "56.3 | % | 23.3 | % | 9.8 | % | 5.3 | % | 2.6 | %",
    "gold": "us-gaap:ShortdurationInsuranceContractsHistoricalClaimsDurationYearFour",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpenseRatio",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanPlanAssetsLevel3ReconciliationLineItems",
     "ok": false
    }
   },
   {
    "n": 333,
    "uid": "fintagging:fincl_subset:test:407",
    "value": "12199",
    "type": "monetaryItemType",
    "row": "Total | $ | 12,199 | $ | 12,199 | $ | 28,684 | $ | 28,699 | $ | 8,093 | $ | 8,060 | $ | 10,030 | $ | 9,937 | $ | 59,006 | $ | 58,895",
    "gold": "us-gaap:AvailableForSaleSecuritiesDebtMaturitiesWithinOneYearFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 334,
    "uid": "fintagging:fincl_subset:test:408",
    "value": "113234",
    "type": "monetaryItemType",
    "row": "Net income | $ | 106,171 | $ | 113,234 | $ | 215,525",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueOrLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": true
    }
   },
   {
    "n": 335,
    "uid": "fintagging:fincl_subset:test:409",
    "value": "3248992",
    "type": "monetaryItemType",
    "row": "Total financial assets | $ 3,248,992 | $ 35,873 | $ 2,597,923 | $ 268,714 | ($ 15,970 ) | $ 2,886,540",
    "gold": "us-gaap:AssetsFairValueDisclosure",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 336,
    "uid": "fintagging:fincl_subset:test:41",
    "value": "49",
    "type": "monetaryItemType",
    "row": "Net increase (decrease) in cash and restricted cash | 49 | ( 149 ) | 38",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalentsPeriodIncreaseDecreaseIncludingExchangeRateEffect",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:NetIncreaseDecreaseInCashAndRestrictedCash",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInRestrictedCash",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncreaseInCashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncreaseDecreaseInRestrictedCashAndInvestments",
     "ok": false
    }
   },
   {
    "n": 337,
    "uid": "fintagging:fincl_subset:test:410",
    "value": "24.9",
    "type": "monetaryItemType",
    "row": "FERC 2021 Transmission Formula Rate Challenge Refunds | 24.9 | 19.7",
    "gold": "us-gaap:RegulatoryLiabilityNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RefundsDueUnderGovernmentContracts",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RefundOfCustomerBillProceeds",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RefundsDueUnderGovernmentContracts",
     "ok": false
    }
   },
   {
    "n": 338,
    "uid": "fintagging:fincl_subset:test:411",
    "value": "0.3",
    "type": "monetaryItemType",
    "row": "Other Income (Expense) | 0.3 | 3.6 | ( 0.3 )",
    "gold": "us-gaap:OtherNonoperatingIncomeExpense",
    "gold_rank": 19,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementOtherIncomeExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherNonoperatingIncomeExpense",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherIncomeExpenseNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherNonoperatingIncomeExpense",
     "ok": true
    }
   },
   {
    "n": 339,
    "uid": "fintagging:fincl_subset:test:412",
    "value": "734140",
    "type": "monetaryItemType",
    "row": "Standard products and services | $ | 795,319 | $ | 734,140 | $ | 848,153",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CostOfGoodsAndServicesSold",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CostOfGoodsAndServicesSold",
     "ok": false
    }
   },
   {
    "n": 340,
    "uid": "fintagging:fincl_subset:test:413",
    "value": "15",
    "type": "monetaryItemType",
    "row": "Operating Revenues \u2014 Non-utility operations | $ | 15 | \u2014 | 848 | 10,308 | $ | 11,171 | \u2014 | ( 186 ) | $ | 10,985",
    "gold": "us-gaap:InterestExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueFromSalesOrServices",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-RevenueFromContractWithCustomerNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 341,
    "uid": "fintagging:fincl_subset:test:414",
    "value": "6.75",
    "type": "percentItemType",
    "row": "On July 3, 2023, the Company entered into a $ 1.225 billion Credit Agreement (as amended, the Credit Agreement) consisting of a $ 500 million revolving credit facility (the Revolving Facility), a $ 300 million Term Loan A Facility (the Term Loan A Facility) and a $ 425 million Term Loan B Facility (the Term Loan B Facility; together with the Revolving Facility and the Term Loan A Facility, collectively, the Facilities) in connection with the Spin-Off that occurred on the same date, maturing on July 3, 2028. The Credit Agreement contains customary covenants relating to us and our subsidiaries concerning, among other things, investments, dispositions of assets, indebtedness, liens on assets, and dividends and other distributions. The Credit Agreement also contains financial covenants related to the total net leverage ratio as discussed below and the consolidated interest coverage ratio of the Company, determined as of the end of each fiscal quarter, to be at least 3.00 to 1.00. The Term Loan B Facility was fully repaid in connection with the issuance of the 6.75 % Senior Secured Notes due 2029 on April 4, 2024, as discussed below. The Term Loan A Facility was fully repaid in connection with the issuance of the 6.625 % Senior Notes due 2032 on September 17, 2024, as discussed below.",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareholdersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancialGuaranteeInsuranceContractsPremiumExpectedToBeCollectedDuringSecondQuarterFollowingTheBalanceSheetDate",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InterestRateOnBorrowedMoneyCurrent",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestRateOnDebtInstrument",
     "ok": false
    }
   },
   {
    "n": 342,
    "uid": "fintagging:fincl_subset:test:415",
    "value": "1",
    "type": "monetaryItemType",
    "row": "Accrued health insurance costs, net | 1 | 6 | 7 | \u2014 | \u2014 | \u2014",
    "gold": "us-gaap:IncreaseDecreaseInWorkersCompensationLiabilities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:AccountPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccruedInsuranceCurrent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccruedCompensation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccruedInsuranceCurrent",
     "ok": false
    }
   },
   {
    "n": 343,
    "uid": "fintagging:fincl_subset:test:416",
    "value": "4",
    "type": "percentItemType",
    "row": "Cash and cash equivalents | 1 | % | \u2014 | % | 4 | % | 6 | %",
    "gold": "us-gaap:DefinedBenefitPlanWeightedAverageAssetAllocations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementPercentOfTotal",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtPeriodEnd",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsPeriodIncreaseDecrease",
     "ok": false
    }
   },
   {
    "n": 344,
    "uid": "fintagging:fincl_subset:test:417",
    "value": "4287",
    "type": "monetaryItemType",
    "row": "Impairment of royalty interests | \u2014 | \u2014 | 4,287",
    "gold": "us-gaap:AssetImpairmentCharges",
    "gold_rank": 70,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromDiscontinuedOperationsNetOfProvisionForIncomeTaxes",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ImpairmentOfRoyaltyInterests",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RoyaltyAssetImpairmentLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ImpairmentOfRoyaltyInterests",
     "ok": false
    }
   },
   {
    "n": 345,
    "uid": "fintagging:fincl_subset:test:418",
    "value": "168",
    "type": "monetaryItemType",
    "row": "Operating lease expense | 168 | 163",
    "gold": "us-gaap:OperatingLeaseCost",
    "gold_rank": 6,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OperatingExpenseOperatingLeaseExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeaseExpense",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OperatingLeaseCosts",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OperatingLeaseExpense",
     "ok": false
    }
   },
   {
    "n": 346,
    "uid": "fintagging:fincl_subset:test:419",
    "value": "60",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ReclassificationFromAccumulatedOtherComprehensiveIncomeCurrentPeriodNetOfTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 347,
    "uid": "fintagging:fincl_subset:test:42",
    "value": "68",
    "type": "monetaryItemType",
    "row": "Liabilities held for sale | 60 | 68",
    "gold": "us-gaap:LiabilitiesOfDisposalGroupIncludingDiscontinuedOperationNoncurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Liabilities_Held_for_Sale",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RealEstateHeldForDevelopmentAndSale",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:LiabilitiesHeldForSale",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LoansHeldForSaleTerm",
     "ok": false
    }
   },
   {
    "n": 348,
    "uid": "fintagging:fincl_subset:test:420",
    "value": "85",
    "type": "monetaryItemType",
    "row": "Other expense/(income) was $ 85 million of income in 2024 compared to $ 27 million of expense in 2023. This change was primarily driven by a $ 130 million net pension and postretirement non-service benefit in 2024 compared to a $ 67 million net pension and postretirement non-service cost in 2023, a $ 21 million net foreign exchange gain in 2024 compared to a $ 73 million net foreign exchange loss in 2023, and $ 69 million in interest income in 2024 compared to $ 40 million in interest income in 2023. These impacts were partially offset by a $ 45 million net loss on derivative activities in 2024 compared to a $ 59 million net gain on derivative activities in 2023, a $ 81 million net loss on the sale of businesses in 2024 compared to a $ 4 million net gain on the sale of business in 2023, and a $ 19 million expense in other miscellaneous expenses in 2024 compared to a $ 4 million expense in other miscellaneous expenses in 2023.",
    "gold": "us-gaap:OtherNonoperatingIncomeExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GainLossOnSaleOfInterestInProjects",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    }
   },
   {
    "n": 349,
    "uid": "fintagging:fincl_subset:test:421",
    "value": "43",
    "type": "monetaryItemType",
    "row": "Cash, Cash Equivalents, and Restricted Cash at Beginning of Period | 51 | 43 | 35",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtBeginningOfPeriod",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtBeginningOfPeriod",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    }
   },
   {
    "n": 350,
    "uid": "fintagging:fincl_subset:test:422",
    "value": "332407",
    "type": "monetaryItemType",
    "row": "Depreciation and amortization | \u200b \u200b | 304,648 | \u200b \u200b | 319,682 | \u200b \u200b | 332,407",
    "gold": "us-gaap:DepreciationDepletionAndAmortization",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DepreciationAndAmortizationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_DeferredTaxAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    }
   },
   {
    "n": 351,
    "uid": "fintagging:fincl_subset:test:423",
    "value": "65.6",
    "type": "monetaryItemType",
    "row": "Mark-to-Market of Risk Management Contracts | ( 35.0 ) | 65.6 | ( 24.4 )",
    "gold": "us-gaap:UnrealizedGainLossOnDerivatives",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GainLossFromPriceRiskManagementActivity",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:MarkToMarketGainsLossesOnDerivativeContracts",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GainLossFromPriceRiskManagementActivity",
     "ok": false
    }
   },
   {
    "n": 352,
    "uid": "fintagging:fincl_subset:test:424",
    "value": "1.3",
    "type": "monetaryItemType",
    "row": "We recognized total stock-based compensation expense of $ 3.4 million, $ 3.6 million, and $ 4.2 million for the years ended December\u00a031, 2024, 2023, and 2022, respectively, and related income tax benefit of $( 0.7 ) million, $( 1.0 ) million, and $( 1.3 ) million for the years ended December\u00a031, 2024, 2023, and 2022, respectively. As of December\u00a031, 2024, we had $ 6.6 million of unrecognized compensation cost related to the nonvested portion of our outstanding awards. The cost is expected to be recognized over a weighted-average period of 2 years. The total fair value of shares vested was $ 3.1 million, $ 4.4 million, and $ 4.3 million for the years ended December\u00a031, 2024, 2023 and 2022, respectively.",
    "gold": "us-gaap:EmployeeServiceShareBasedCompensationTaxBenefitFromCompensationExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EmployeeServiceShareBasedCompensationNonvestedAwardsTotalCompensationCostNotYetRecognized",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockBasedCompensation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EmployeeServiceShareBasedCompensationNonvestedAwardsTotalCompensationCostNotYetRecognized",
     "ok": false
    }
   },
   {
    "n": 353,
    "uid": "fintagging:fincl_subset:test:425",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Interest cost | 7 | 7 | \u2014 | \u2014",
    "gold": "us-gaap:DefinedBenefitPlanPlanAssetsBenefitsPaid",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestCostForPlantConstructionUsingIntermediaryPolicy",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InterestCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestCostForPlantConstructionUsingIntermediaryPolicy",
     "ok": false
    }
   },
   {
    "n": 354,
    "uid": "fintagging:fincl_subset:test:426",
    "value": "1767",
    "type": "monetaryItemType",
    "row": "5 | \u200b \u200b | Unfunded real estate loan commitments | \u200b \u200b | \u2014 | \u200b \u200b | \u200b \u200b | 1,767 | (2) | \u200b \u200b | \u2014 | \u200b \u200b | \u200b \u200b | \u2014 | \u200b \u200b | \u200b \u200b | 1,767",
    "gold": "us-gaap:OffBalanceSheetCreditLossLiabilityCreditLossExpenseReversal",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsNet",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnfundedLoanCommitmentMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:UnfundedCommitmentsAndLettersOfCredit",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UnfundedLoanCommitmentMember",
     "ok": false
    }
   },
   {
    "n": 355,
    "uid": "fintagging:fincl_subset:test:427",
    "value": "38269",
    "type": "monetaryItemType",
    "row": "Balance December 31, 2022 | $ | 2,391,003 | 1,935,400 | $ | 94,016 | 291,719,310 | $ | 29 | $ | 3,320,087 | $ | ( 1,079,087 ) | $ | 17,689 | $ | 38,269",
    "gold": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:BalanceSheetAccountBalanceMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinancingReceivables1To29DaysPastDueMember",
     "ok": false
    }
   },
   {
    "n": 356,
    "uid": "fintagging:fincl_subset:test:428",
    "value": "14036",
    "type": "monetaryItemType",
    "row": "Other | \u200b \u200b | \u200b \u200b | 13,306 | \u200b \u200b | \u200b \u200b | 14,036",
    "gold": "us-gaap:DeferredTaxAssetsOther",
    "gold_rank": 95,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherAssets",
     "ok": false
    }
   },
   {
    "n": 357,
    "uid": "fintagging:fincl_subset:test:429",
    "value": "719",
    "type": "monetaryItemType",
    "row": "May 19, 2016 | May 19, 2026 (1) May 19, 2026 (1) | 2.650 | % | Senior notes | 5/19; 11/19 (2) 5/19; 11/19 (2) | 728 | 719",
    "gold": "us-gaap:LongTermDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SeniorNotes",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:LongTermDebt",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SeniorNotes",
     "ok": false
    }
   },
   {
    "n": 358,
    "uid": "fintagging:fincl_subset:test:43",
    "value": "17",
    "type": "monetaryItemType",
    "row": "Proceeds from the sales of real estate investments were $ 64 million in 2024, $ 0\u00a0million in 2023 and $ 10 million in 2022.  Gains of $ 17 million and $ 4 million were realized on those sales in 2024 and 2022, respectively.  Net realized investment losses in 2024, 2023 and 2022 included $ 5 million, $ 9 million and $ 12 million, respectively, of impairment charges related to real estate.  Accumulated depreciation on real estate held for investment purposes was $ 581 million and $ 556 million at December\u00a031, 2024 and 2023, respectively.",
    "gold": "us-gaap:GainsLossesOnSalesOfInvestmentRealEstate",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromRealEstateInvestments",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfRealEstateHeldforinvestment",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:GainsOnSalesOfRealEstate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:GainsLossesOnSalesOfInvestmentRealEstate",
     "ok": true
    }
   },
   {
    "n": 359,
    "uid": "fintagging:fincl_subset:test:430",
    "value": "1537",
    "type": "monetaryItemType",
    "row": "Other | Various | 2,726 | 1,537",
    "gold": "us-gaap:RegulatoryLiabilities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueEquityLevel2ToLevel1TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfOtherAssets1",
     "ok": false
    }
   },
   {
    "n": 360,
    "uid": "fintagging:fincl_subset:test:431",
    "value": "79.2",
    "type": "monetaryItemType",
    "row": "Our worldwide income tax expense for 2024 was $ 56.9 million compared to $ 79.2 million for 2023.  The decrease in tax expense was primarily attributable to tax expense of $ 11.8 million in 2023 related to an audit settlement as well as changes in the amount and the geographic mix of our pre-tax earnings (losses) in the jurisdictions in which we operate.",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": 64,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:IncomeTaxProvision",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxExpenseBenefit",
     "ok": true
    }
   },
   {
    "n": 361,
    "uid": "fintagging:fincl_subset:test:433",
    "value": "4.14",
    "type": "percentItemType",
    "row": "None",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpenseRatio",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentItemType",
     "ok": false
    }
   },
   {
    "n": 362,
    "uid": "fintagging:fincl_subset:test:434",
    "value": "34",
    "type": "monetaryItemType",
    "row": "Service cost | 35 | 34 | 6 | 6",
    "gold": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ServiceCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TypeOfCostGoodOrServiceExtensibleList",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.ServiceCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanServiceCost",
     "ok": false
    }
   },
   {
    "n": 363,
    "uid": "fintagging:fincl_subset:test:435",
    "value": "336",
    "type": "monetaryItemType",
    "row": "Debt of Freddie Mac | \u2014 | 336 | 90 | \u2014 | 426",
    "gold": "us-gaap:DebtInstrumentFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareholdersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MaturitiesOfSeniorDebt",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TotalDebt",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Maturity30To90DaysMember",
     "ok": false
    }
   },
   {
    "n": 364,
    "uid": "fintagging:fincl_subset:test:436",
    "value": "1049",
    "type": "monetaryItemType",
    "row": "2023 | 614 | 1,049 | 2020 - | Before",
    "gold": "us-gaap:ShortdurationInsuranceContractsCumulativePaidClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossBeforeTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossBeforeTax",
     "ok": false
    }
   },
   {
    "n": 365,
    "uid": "fintagging:fincl_subset:test:437",
    "value": "400000",
    "type": "monetaryItemType",
    "row": "2024 notes (3)(5) | 2024 2024 | N/A | \u200b \u200b | \u200b \u200b | \u2014 | \u200b \u200b | 400,000",
    "gold": "us-gaap:DebtInstrumentCarryingAmount",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItemMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NotesPayable",
     "ok": false
    }
   },
   {
    "n": 366,
    "uid": "fintagging:fincl_subset:test:438",
    "value": "346.2",
    "type": "monetaryItemType",
    "row": "Depreciation and Amortization Depreciation and Amortization | 346.2 | \u2014 | \u2014 | 346.2",
    "gold": "us-gaap:UtilitiesOperatingExpenseDepreciationAndAmortization",
    "gold_rank": 12,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:DepreciationAndAmortizationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepreciationAndAmortization",
     "ok": false
    }
   },
   {
    "n": 367,
    "uid": "fintagging:fincl_subset:test:439",
    "value": "1358",
    "type": "monetaryItemType",
    "row": "Net income | $ | 1,373 | $ | 1,358 | $ | 1,091",
    "gold": "us-gaap:ProfitLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    }
   },
   {
    "n": 368,
    "uid": "fintagging:fincl_subset:test:44",
    "value": "128",
    "type": "monetaryItemType",
    "row": "Net postemployment benefit losses/(gains) reclassified to net income/(loss) | ( 19 ) | 5 | ( 14 ) | 128 | ( 13 ) | 115 | ( 13 ) | 5 | ( 8 )",
    "gold": "us-gaap:ReclassificationFromAociCurrentPeriodBeforeTaxAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeDefinedBenefitPlansNetUnamortizedGainLossArisingDuringPeriodNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_NetPostemploymentBenefitLossesGainsReclassifiedToIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanAccumulatedOtherComprehensiveIncomeNetGainsLossesAfterTax",
     "ok": false
    }
   },
   {
    "n": 369,
    "uid": "fintagging:fincl_subset:test:440",
    "value": "7.8",
    "type": "monetaryItemType",
    "row": "Other Revenues | 3.5 | 7.4 | 8.9 | 7.8 | 22.4 | 2.9 | 1.1",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Revenues",
     "ok": false
    }
   },
   {
    "n": 370,
    "uid": "fintagging:fincl_subset:test:441",
    "value": "80",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:OtherComprehensiveIncomeLossCashFlowHedgeGainLossBeforeReclassificationAndTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 371,
    "uid": "fintagging:fincl_subset:test:442",
    "value": "38",
    "type": "monetaryItemType",
    "row": "Net deferred gains/(losses) on net investment hedges | 162 | ( 41 ) | 121 | ( 157 ) | 38 | ( 119 ) | 452 | ( 109 ) | 343",
    "gold": "us-gaap:ReclassificationFromAociCurrentPeriodNetOfTaxAttributableToParent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AmountOfIneffectivenessOnNetInvestmentHedges",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetDeferredGainsLossesOnNetInvestmentHedges",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EffectOfNetInvestmentHedgeOnResultsOfOperationsAbstract",
     "ok": false
    }
   },
   {
    "n": 372,
    "uid": "fintagging:fincl_subset:test:443",
    "value": "1955",
    "type": "monetaryItemType",
    "row": "Cash from (used for) operating activities \u2013 continuing operations | 1,955 | 2,101 | 2,134",
    "gold": "us-gaap:NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsCashFlowOperatingActivities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashProvidedByOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetCashProvidedByUsedInOperatingActivitiesContinuingOperations",
     "ok": true
    }
   },
   {
    "n": 373,
    "uid": "fintagging:fincl_subset:test:444",
    "value": "0.2",
    "type": "monetaryItemType",
    "row": "Company Contributions (a) | 8.3 | 0.4 | \u2014 | 0.5 | \u2014 | 0.1 | 0.2",
    "gold": "us-gaap:DefinedBenefitPlanContributionsByEmployer",
    "gold_rank": 24,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ContributionsInAidOfConstruction",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashFlowsProvidedByOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PensionContributions",
     "ok": false
    }
   },
   {
    "n": 374,
    "uid": "fintagging:fincl_subset:test:445",
    "value": "27328",
    "type": "monetaryItemType",
    "row": "Industrial | Duncan, SC | \u2014 | 2,819 | 24,509 | 27,328 | 3,704 | 2021",
    "gold": "us-gaap:RealEstateGrossAtCarryingValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate202110ProspectiveMember",
     "ok": false
    }
   },
   {
    "n": 375,
    "uid": "fintagging:fincl_subset:test:446",
    "value": "523",
    "type": "monetaryItemType",
    "row": "Latin America (1) Latin America (1) | 616 | 589 | 523",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LatinAmericaDestinationMember",
     "ok": false
    }
   },
   {
    "n": 376,
    "uid": "fintagging:fincl_subset:test:447",
    "value": "324",
    "type": "monetaryItemType",
    "row": "Translated earnings contracts (4) Translated earnings contracts (4) | 9,817 | 859 | ( 327 ) | 5,042 | 324 | ( 80 )",
    "gold": "us-gaap:DerivativeFairValueOfDerivativeAsset",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UndistributedEarnings",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DistributedEarnings",
     "ok": false
    }
   },
   {
    "n": 377,
    "uid": "fintagging:fincl_subset:test:448",
    "value": "155",
    "type": "monetaryItemType",
    "row": "Other noncurrent assets | 155 | 157",
    "gold": "us-gaap:OtherAssetsNoncurrent",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OtherNoncurrentAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherNoncurrentAssetsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherNoncurrentAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherAssetsNoncurrent",
     "ok": true
    }
   },
   {
    "n": 378,
    "uid": "fintagging:fincl_subset:test:45",
    "value": "44.62",
    "type": "perShareItemType",
    "row": "Granted | 7 | $ | 66.89 | 21 | $ | 44.62",
    "gold": "us-gaap:ShareBasedCompensationArrangementByShareBasedPaymentAwardEquityInstrumentsOtherThanOptionsGrantsInPeriodWeightedAverageGrantDateFairValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensationExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:StockGrantedDuringPeriodValueSharebasedCompensation",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap\u57fa\u672c\u6bcf\u80a1\u6536\u76ca",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:StockGrantedDuringPeriodValueSharebasedCompensation",
     "ok": false
    }
   },
   {
    "n": 379,
    "uid": "fintagging:fincl_subset:test:450",
    "value": "13.7",
    "type": "monetaryItemType",
    "row": "Other Regulatory Assets Pending Final Regulatory Approval | 18.7 | 13.7",
    "gold": "us-gaap:RegulatoryAssetsNoncurrent",
    "gold_rank": 8,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:OtherRegulatoryAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherRegulatoryAssetsLiabilitiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherRegulatoryAssetsPendingFinalRegulatoryApproval",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssets",
     "ok": false
    }
   },
   {
    "n": 380,
    "uid": "fintagging:fincl_subset:test:451",
    "value": "5.52",
    "type": "percentItemType",
    "row": "Discount rate | 5.93 | % | 5.52 | % | 5.91 | % | 5.54 | %",
    "gold": "us-gaap:DefinedBenefitPlanAssumptionsUsedCalculatingBenefitObligationDiscountRate",
    "gold_rank": 20,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MeasurementInputDiscountRateMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DiscountRate",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseWeightedAverageDiscountRatePercent",
     "ok": false
    }
   },
   {
    "n": 381,
    "uid": "fintagging:fincl_subset:test:452",
    "value": "17",
    "type": "monetaryItemType",
    "row": "Claims and claim adjustment expenses (benefit) (3) Claims and claim adjustment expenses (benefit) (3) | ( 2 ) | ( 5 ) | 17",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ClaimsAndClaimAdjustmentExpensesBenefit",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilityForClaimsAndClaimsAdjustmentExpense",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_ClaimsAndClaimsAdjustmentExpensesNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilityForClaimsAndClaimsAdjustmentExpenseTable",
     "ok": false
    }
   },
   {
    "n": 382,
    "uid": "fintagging:fincl_subset:test:453",
    "value": "23947",
    "type": "monetaryItemType",
    "row": "Other comprehensive income (loss) | ( 3,347 ) | ( 8,206 ) | 23,947",
    "gold": "us-gaap:OtherComprehensiveIncomeLossNetOfTax",
    "gold_rank": 7,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLossTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_OtherComprehensiveIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OtherComprehensiveIncomeLoss",
     "ok": false
    }
   },
   {
    "n": 383,
    "uid": "fintagging:fincl_subset:test:454",
    "value": "2348",
    "type": "monetaryItemType",
    "row": "\u200b \u200b | \u200b \u200b | $ | ( 198,262 ) | \u200b \u200b | $ | 2,348 | \u200b \u200b | $ | ( 195,914 )",
    "gold": "us-gaap:OtherComprehensiveIncomeLossTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ShareholdersEquityAmountChange",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    }
   },
   {
    "n": 384,
    "uid": "fintagging:fincl_subset:test:455",
    "value": "55",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncreaseDecreaseInOtherOperatingAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 385,
    "uid": "fintagging:fincl_subset:test:456",
    "value": "28",
    "type": "monetaryItemType",
    "row": "Federal | $ | 13 | $ | 22 | $ | 28",
    "gold": "us-gaap:CurrentFederalTaxExpenseBenefit",
    "gold_rank": 10,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FederalFundsPurchased",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FederalFundsPurchased",
     "ok": false
    }
   },
   {
    "n": 386,
    "uid": "fintagging:fincl_subset:test:457",
    "value": "92627",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncomeLossFromContinuingOperationsBeforeIncomeTaxesDomestic",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 387,
    "uid": "fintagging:fincl_subset:test:458",
    "value": "2",
    "type": "monetaryItemType",
    "row": "> 100 > 100 | 2 | \u2014 | \u2014 | \u2014 | \u2014 | \u2014 | 2",
    "gold": "us-gaap:NotesReceivableGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel2Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel2Member",
     "ok": false
    }
   },
   {
    "n": 388,
    "uid": "fintagging:fincl_subset:test:459",
    "value": "444",
    "type": "monetaryItemType",
    "row": "6.625 % Senior notes due 10/15/2032 ($ 450 million par value) 6.625 % Senior notes due 10/15/2032 ($ 450 million par value) | 444 | \u2014",
    "gold": "us-gaap:LongTermDebt",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:NotesPayable",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SeniorNotes",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap SeniorSecurities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SeniorLongTermNotes",
     "ok": false
    }
   },
   {
    "n": 389,
    "uid": "fintagging:fincl_subset:test:46",
    "value": "314",
    "type": "monetaryItemType",
    "row": "Total cash equivalents | 571 | \u2014 | \u2014 | 571 | 257 | \u2014 | 314",
    "gold": "us-gaap:CashEquivalentsAtCarryingValue",
    "gold_rank": 38,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsUnrestrictedCashAndCashEquivalentsPolicy",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtCarryingValue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsUnrestrictedCashAndCashEquivalentsPolicy",
     "ok": false
    }
   },
   {
    "n": 390,
    "uid": "fintagging:fincl_subset:test:460",
    "value": "12",
    "type": "monetaryItemType",
    "row": "Asset-related costs - Cost of products sold | \u2014 | 42 | 12",
    "gold": "us-gaap:RestructuringAndRelatedCostIncurredCost",
    "gold_rank": 23,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CostOfGoodsSold",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CostOfGoodsAndServicesSold",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CostOfGoodsSold",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CostOfGoodsAndServicesSold",
     "ok": false
    }
   },
   {
    "n": 391,
    "uid": "fintagging:fincl_subset:test:461",
    "value": "3",
    "type": "monetaryItemType",
    "row": "Restricted cash | 3 | 3 | 10",
    "gold": "us-gaap:RestrictedCashAndCashEquivalentsAtCarryingValue",
    "gold_rank": 40,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RestrictedCashAndEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RestrictedCashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RestrictedCash",
     "ok": false
    }
   },
   {
    "n": 392,
    "uid": "fintagging:fincl_subset:test:462",
    "value": "127",
    "type": "monetaryItemType",
    "row": "Total | $ | 53 | 23 | % | $ | 126 | 25 | % | $ | 127 | 26 | %",
    "gold": "us-gaap:IncomeTaxExpenseBenefit",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 393,
    "uid": "fintagging:fincl_subset:test:463",
    "value": "13679",
    "type": "monetaryItemType",
    "row": "Business Insurance | $ | 1,698 | $ | 49,731 | $ | 10,831 | $ | 21,345 | $ | 2,560 | $ | 13,679 | $ | 3,588 | $ | 3,303 | $ | 22,078",
    "gold": "us-gaap:SupplementaryInsuranceInformationBenefitsClaimsLossesAndSettlementExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InsuranceRecoveries",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:BusinessInsurance",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InsuranceRecoveries",
     "ok": false
    }
   },
   {
    "n": 394,
    "uid": "fintagging:fincl_subset:test:464",
    "value": "20",
    "type": "integerItemType",
    "row": "The 1.75 % exchangeable notes are exchangeable, only under certain conditions, at an exchange rate of 4.7056 common shares of Nabors per $1,000 principal amount of exchangeable notes (equivalent to an exchange price of approximately $ 212.51 per common share). Upon any exchange, Nabors will settle its exchange obligation in cash, common shares of Nabors, or a combination of cash and common shares, at our election. The 1.75 % exchangeable notes are redeemable, in whole or in part, at our option at any time on or after June 15, 2026 only if the last reported sale price per common shares exceeds 130 % of the exchange price on (1) each of at least 20 trading days, whether or not consecutive, during the 30 consecutive trading days ending on, and including, the trading days immediately before the date of the related redemption notice; and (2) the trading day immediately before we send such notice, at a cash redemption price equal to 100 % of the principal amount to be redeemed plus accrued and unpaid interest.  If a \u201cfundamental change\u201d (as defined in the Indenture) occurs, subject to certain conditions, holders may require us to repurchase for cash any or all of their 1.75 % exchangeable notes at a repurchase price equal to 100 % of the principal amount of the 1.75 % exchangeable notes to be repurchased, plus accrued and unpaid interest. Based on our assessment of the features of the 1.75 % exchangeable notes, it was determined that there are features that need to be assessed for bifurcation as a derivative. As part of the assessment, the features were either not required to be bifurcated based on accounting guidance or would have no value if bifurcated.",
    "gold": "us-gaap:DebtInstrumentConvertibleThresholdTradingDays",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DebtInstrumentConvertibleCarryingAmountOfTheEquityComponent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DebtIssuance",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ExchangeableDebtMember",
     "ok": false
    }
   },
   {
    "n": 395,
    "uid": "fintagging:fincl_subset:test:465",
    "value": "1519",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ComprehensiveIncomeNetOfTaxIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 396,
    "uid": "fintagging:fincl_subset:test:466",
    "value": "184",
    "type": "monetaryItemType",
    "row": "Software and processing fees | 627 | 184 | 811 | \u2014 | \u2014 | \u2014 | \u2014 | \u2014 | \u2014 | 811",
    "gold": "us-gaap:RevenueNotFromContractWithCustomer",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RevenueRecognition_FeesAndCommissionsRecognizedInOperatingIncome",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SoftwareAndSoftwareDevelopmentCostsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:SoftwareAndProcessingFees",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SoftwareAndProcessingFees",
     "ok": false
    }
   },
   {
    "n": 397,
    "uid": "fintagging:fincl_subset:test:467",
    "value": "14.2",
    "type": "monetaryItemType",
    "row": "Balance as of December 31, 2022 | $ | 160.4 | $ | 69.1 | $ | 4.6 | $ | ( 40.0 ) | $ | 23.7 | $ | 14.2",
    "gold": "us-gaap:FairValueNetDerivativeAssetLiabilityMeasuredOnRecurringBasisWithUnobservableInputs",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceWithdrawal",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:OtherCurrentAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PolicyholderAccountBalanceTable",
     "ok": false
    }
   },
   {
    "n": 398,
    "uid": "fintagging:fincl_subset:test:468",
    "value": "417",
    "type": "monetaryItemType",
    "row": "Actual return on plan assets | 409 | 551 | 8 | ( 2 ) | 417 | 549",
    "gold": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperationsOrEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_ReturnOnPlanAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActualReturnOnPlanAssets",
     "ok": true
    }
   },
   {
    "n": 399,
    "uid": "fintagging:fincl_subset:test:469",
    "value": "8037",
    "type": "monetaryItemType",
    "row": "Land | 8,037 | 8,037",
    "gold": "us-gaap:Land",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Land",
     "ok": true
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LandAndLandImprovements",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Land",
     "ok": true
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Land",
     "ok": true
    }
   },
   {
    "n": 400,
    "uid": "fintagging:fincl_subset:test:47",
    "value": "17",
    "type": "monetaryItemType",
    "row": "Change in gain (loss) recognized in OCI (effective portion) is primarily driven by increases in commodity prices and fluctuations in currency and interest rates. The tax impact of the cash flow hedges was $( 26 ) million and $ 17 million in 2024 and 2023, respectively.",
    "gold": "us-gaap:OtherComprehensiveIncomeLossCashFlowHedgeGainLossBeforeReclassificationTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccumulatedOtherComprehensiveIncomeLossCumulativeChangesInNetGainLossFromCashFlowHedgesEffectNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetChangeInCashFlowHedges",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccumulatedOtherComprehensiveIncomeLossCumulativeChangesInNetGainLossFromCashFlowHedgesEffectNetOfTax",
     "ok": false
    }
   },
   {
    "n": 401,
    "uid": "fintagging:fincl_subset:test:470",
    "value": "10502",
    "type": "monetaryItemType",
    "row": "10,366 | 10,502 | 17,480",
    "gold": "us-gaap:CostsAndExpenses",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate201817Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DebtSecuritiesAvailableForSaleMaturityAfter10YearsWeightedAverageYield",
     "ok": false
    }
   },
   {
    "n": 402,
    "uid": "fintagging:fincl_subset:test:471",
    "value": "7.50",
    "type": "percentItemType",
    "row": "None",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentItemType",
     "ok": false
    }
   },
   {
    "n": 403,
    "uid": "fintagging:fincl_subset:test:472",
    "value": "1049650",
    "type": "monetaryItemType",
    "row": "U.S. Drilling | \u200b \u200b | $ | 1,049,650 | \u200b \u200b | $ | 1,239,765",
    "gold": "us-gaap:Assets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InventoryDrillingNoncurrent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DrillingRightsMember",
     "ok": false
    }
   },
   {
    "n": 404,
    "uid": "fintagging:fincl_subset:test:473",
    "value": "5760",
    "type": "monetaryItemType",
    "row": "Trading | FV - NI | 38,385 | 29,854 | 5,760 | 2,771 | \u2014 | 38,385",
    "gold": "us-gaap:TradingSecurities",
    "gold_rank": 45,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DebtSecuritiesTradingAndEquitySecuritiesFvNiCost",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetChangeInFairValueOfFinancialAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TradingSecuritiesRealizedGain",
     "ok": false
    }
   },
   {
    "n": 405,
    "uid": "fintagging:fincl_subset:test:474",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Cash and cash equivalents | $ | 360 | $ | \u2014 | $ | 360 | $ | 287 | $ | \u2014 | $ | 287",
    "gold": "us-gaap:ShortTermInvestments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsAxis",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsLineItems",
     "ok": false
    }
   },
   {
    "n": 406,
    "uid": "fintagging:fincl_subset:test:475",
    "value": "27",
    "type": "monetaryItemType",
    "row": "Minimum lease payments receivable Minimum lease payments receivable | $ | 77 | $ | 61 | $ | 38 | $ | 27 | $ | 17 | $ | 22 | $ | 242",
    "gold": "us-gaap:SalesTypeAndDirectFinancingLeasesLeaseReceivablePaymentsToBeReceivedFourYears",
    "gold_rank": 82,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeasesFutureMinimumPaymentsReceivableCurrent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapMinimumLeasePaymentsReceivable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CapitalLeasesFutureMinimumPaymentsReceivable",
     "ok": false
    }
   },
   {
    "n": 407,
    "uid": "fintagging:fincl_subset:test:476",
    "value": "3271",
    "type": "monetaryItemType",
    "row": "December 31, 2024 | 21,294 | $ | 424 | $ | 1,982 | $ | 865 | $ | 3,271",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap Total Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueMeasurementWithUnobservableInputsReconciliationLiabilityTransfersIntoLevel3",
     "ok": false
    }
   },
   {
    "n": 408,
    "uid": "fintagging:fincl_subset:test:477",
    "value": "111.1",
    "type": "monetaryItemType",
    "row": "Fair Value of Plan Assets as of January 1, | $ | 1,673.3 | $ | 137.5 | $ | 243.0 | $ | 204.6 | $ | 177.8 | $ | 90.2 | $ | 111.1",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": 18,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueAssetsLevel1ToLevel2TransfersAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_FairValueOfPlanAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
     "ok": true
    }
   },
   {
    "n": 409,
    "uid": "fintagging:fincl_subset:test:478",
    "value": "16370.3",
    "type": "monetaryItemType",
    "row": "TOTAL LIABILITIES AND MEMBER\u2019S EQUITY | $ | 16,370.3 | $ | 15,072.5",
    "gold": "us-gaap:LiabilitiesAndStockholdersEquity",
    "gold_rank": 6,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalLiabilitiesAndMembersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_TotalLiabilitiesAndMembersEquity",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesTotalMember",
     "ok": false
    }
   },
   {
    "n": 410,
    "uid": "fintagging:fincl_subset:test:479",
    "value": "22.0",
    "type": "monetaryItemType",
    "row": "SWEPCo | 22.0 | 22.0 | 12.7 | 12.7",
    "gold": "us-gaap:InvestmentsInAffiliatesSubsidiariesAssociatesAndJointVentures",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingChangesAndErrorCorrectionsAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PropertyAndEquipment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryAsset",
     "ok": false
    }
   },
   {
    "n": 411,
    "uid": "fintagging:fincl_subset:test:48",
    "value": "447.0",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsForConstructionInProcess",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 412,
    "uid": "fintagging:fincl_subset:test:480",
    "value": "16638",
    "type": "monetaryItemType",
    "row": "Personal Insurance | 1,294 | 8,992 | 8,446 | 16,638 | 640 | 11,606 | 2,629 | 1,640 | 17,169",
    "gold": "us-gaap:SupplementaryInsuranceInformationPremiumRevenue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PropertyAndCasualtyPersonalInsuranceProductLineMember",
     "ok": false
    }
   },
   {
    "n": 413,
    "uid": "fintagging:fincl_subset:test:481",
    "value": "51",
    "type": "monetaryItemType",
    "row": "The Company expects $ 3 million of pre-tax unrealized gains related to its foreign exchange contracts and interest rate derivatives included in AOCI as of December\u00a031, 2024 to be reclassified into earnings within the next twelve months. The total amount, net of income taxes, of the cash flow hedge effect on the accompanying consolidated statements of income was $ 31 million, $ 51 million, and $( 10 ) million for the years ended December\u00a031, 2024, 2023 and 2022, respectively.",
    "gold": "us-gaap:OtherComprehensiveIncomeLossCashFlowHedgeGainLossReclassificationAfterTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementEffectOfCashFlowHedge",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestRateCashFlowHedgeGainLossReclassifiedToEarningsNet",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetCashFlowsProvidedByOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashFlowHedgeGainLossToBeReclassifiedWithinTwelveMonths",
     "ok": false
    }
   },
   {
    "n": 414,
    "uid": "fintagging:fincl_subset:test:482",
    "value": "87",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsOfDividends",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 415,
    "uid": "fintagging:fincl_subset:test:483",
    "value": "38",
    "type": "monetaryItemType",
    "row": "Cash, Cash Equivalents and Restricted Cash at Beginning of Period | 38 | 21 | 13",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
    "gold_rank": 1,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtBeginningOfPeriod",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtBeginningOfPeriod",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    }
   },
   {
    "n": 416,
    "uid": "fintagging:fincl_subset:test:484",
    "value": "2090",
    "type": "monetaryItemType",
    "row": "Accumulated benefit obligation, end of year | $ | 1,835 | $ | 2,090 | $ | 53 | $ | 58 | N/A | N/A",
    "gold": "us-gaap:DefinedBenefitPlanAccumulatedBenefitObligation",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:RetireeBenefitObligation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanAccumulatedBenefitObligation",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_AccumulatedBenefitObligation",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanAccumulatedBenefitObligation",
     "ok": true
    }
   },
   {
    "n": 417,
    "uid": "fintagging:fincl_subset:test:485",
    "value": "25.0",
    "type": "monetaryItemType",
    "row": "On March 25, 2023, we amended our existing $ 25.0 million swingline credit facility (the Swingline Facility) to extend the maturity date of the facility from March 27, 2024 to March\u00a027, 2025 . The Swingline Facility does not amortize and is unsecured. Borrowings may be made at interest rates equal to (a) SOFR, plus a margin of 90.0 basis points, or (b) a base rate, plus a margin of 12.5 basis points. As of December 31, 2023, there were no amounts outstanding under this Swingline Facility.",
    "gold": "us-gaap:LineOfCreditFacilityMaximumBorrowingCapacity",
    "gold_rank": 45,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LineOfCreditFacilityMaximumMonthendOutstandingAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AmendedOrRestatedCreditFacility",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LineOfCreditFacilityMaximumAmountOutstandingDuringPeriod",
     "ok": false
    }
   },
   {
    "n": 418,
    "uid": "fintagging:fincl_subset:test:486",
    "value": "40099",
    "type": "monetaryItemType",
    "row": "Intangible assets, net | 40,099 | 42,448",
    "gold": "us-gaap:IntangibleAssetsNetExcludingGoodwill",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:BalanceSheetAccount",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IntangibleAssetsNetExcludingGoodwill",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:IntangibleAssetsNet",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:IntangibleAssetsNetExcludingGoodwill",
     "ok": true
    }
   },
   {
    "n": 419,
    "uid": "fintagging:fincl_subset:test:487",
    "value": "42289",
    "type": "monetaryItemType",
    "row": "Trading | FV - NI | 51,872 | 42,289 | 6,556 | 3,027 | \u2014 | 51,872",
    "gold": "us-gaap:TradingSecurities",
    "gold_rank": 44,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TradingSecurities",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TradingSecuritiesEquityCost",
     "ok": false
    }
   },
   {
    "n": 420,
    "uid": "fintagging:fincl_subset:test:488",
    "value": "105.5",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:InterestExpenseNonoperating",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 421,
    "uid": "fintagging:fincl_subset:test:489",
    "value": "5728",
    "type": "monetaryItemType",
    "row": "Cash flows related to derivatives | 5,728 | 4,326 | 4,769",
    "gold": "us-gaap:PaymentsForProceedsFromDerivativeInstrumentInvestingActivities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashFlowsFromDerivatives",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashFlowsBetweenTransfereeAndTransferorProceedsFromCollectionsReinvestedInRevolvingPeriodTransfers",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-CashFlowsProvidedByOperatingActivities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EffectOnFutureCashFlowsAmount",
     "ok": false
    }
   },
   {
    "n": 422,
    "uid": "fintagging:fincl_subset:test:49",
    "value": "56",
    "type": "monetaryItemType",
    "row": "Paid in February 2023 | 56",
    "gold": "us-gaap:CashDividendsPaidToParentCompany",
    "gold_rank": 84,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:PrepaidExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AdditionalPaidInCapital",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashPaidForDiscontinuedOperations",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AdditionalPaidInCapital",
     "ok": false
    }
   },
   {
    "n": 423,
    "uid": "fintagging:fincl_subset:test:490",
    "value": "3899",
    "type": "monetaryItemType",
    "row": "Available-for-sale | $ \u2014 | $ 3,316 | $ 583 | $\u2014 | $ 3,899",
    "gold": "us-gaap:AvailableForSaleSecuritiesDebtSecurities",
    "gold_rank": 15,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AvailableForSaleSecurities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AvailableForSaleSecuritiesCurrent",
     "ok": false
    }
   },
   {
    "n": 424,
    "uid": "fintagging:fincl_subset:test:491",
    "value": "157827",
    "type": "monetaryItemType",
    "row": "For the year ending December\u00a031,\u00a02026 | \u200b \u200b | $ | 157,827",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsAmortizationExpenseYearTwo",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalRevenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryAsset",
     "ok": false
    }
   },
   {
    "n": 425,
    "uid": "fintagging:fincl_subset:test:492",
    "value": "84.2",
    "type": "monetaryItemType",
    "row": "Unrecovered Winter Storm Fuel Costs - earns a return (a) | 84.2 | 93.9 | 1 year",
    "gold": "us-gaap:RegulatoryAssetsCurrent",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:UnrecoveredCostsForPurchasedGasAmount",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccumulatedOtherComprehensiveLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:UnrecoveredCostsForPurchasedGasAmount",
     "ok": false
    }
   },
   {
    "n": 426,
    "uid": "fintagging:fincl_subset:test:493",
    "value": "121124",
    "type": "monetaryItemType",
    "row": "Spatial | 121,124 | 59,237 | 35,155",
    "gold": "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingChangesAndErrorCorrectionsAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItems",
     "ok": false
    }
   },
   {
    "n": 427,
    "uid": "fintagging:fincl_subset:test:494",
    "value": "\u2014",
    "type": "monetaryItemType",
    "row": "Pension Plans | $ | 101.2 | $ | 11.8 | $ | 0.5 | $ | 2.6 | $ | \u2014 | $ | 2.0 | $ | 8.8",
    "gold": "us-gaap:DefinedBenefitPlanExpectedFutureEmployerContributionsNextFiscalYear",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromPensionPlans",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PensionPlans",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapDefinedBenefitPensionPlanAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PensionAndOtherPostretirementDefinedBenefitPlansLiabilitiesCurrent",
     "ok": false
    }
   },
   {
    "n": 428,
    "uid": "fintagging:fincl_subset:test:495",
    "value": "36801",
    "type": "monetaryItemType",
    "row": "Industrial | Byhalia, MS | \u2014 | 1,006 | 35,795 | 36,801 | 12,898 | 2011",
    "gold": "us-gaap:RealEstateGrossAtCarryingValue",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancialGuaranteeInsuranceContractsPremiumExpectedToBeCollectedMoreThan30AndWithin35YearsFromBalanceSheetDate",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": false
    }
   },
   {
    "n": 429,
    "uid": "fintagging:fincl_subset:test:496",
    "value": "85.9",
    "type": "monetaryItemType",
    "row": "Benefit Obligation as of December 31, | $ | 849.5 | $ | 66.4 | $ | 134.6 | $ | 98.8 | $ | 85.9 | $ | 43.7 | $ | 53.7",
    "gold": "us-gaap:DefinedBenefitPlanBenefitObligation",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanBenefitObligation",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapBenefitObligationDueInOneYearOrLess",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanBenefitObligation",
     "ok": true
    }
   },
   {
    "n": 430,
    "uid": "fintagging:fincl_subset:test:497",
    "value": "1366",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:IncomeLossFromEquityMethodInvestments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 431,
    "uid": "fintagging:fincl_subset:test:498",
    "value": "3",
    "type": "monetaryItemType",
    "row": "Amounts reclassified from accumulated other comprehensive loss (5) Amounts reclassified from accumulated other comprehensive loss (5) | 3 | ( 61 ) | ( 58 )",
    "gold": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementOtherComponentsOtherComprehensiveLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ReclassificationFromAccumulatedOtherComprehensiveIncomeCurrentPeriodBeforeTax",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AmountReclassifiedOutofAccumulatedOtherComprehensiveIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ReclassificationFromAccumulatedOtherComprehensiveIncomeCurrentPeriodBeforeTax",
     "ok": false
    }
   },
   {
    "n": 432,
    "uid": "fintagging:fincl_subset:test:5",
    "value": "72",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DeferredTaxLiabilitiesOther",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 433,
    "uid": "fintagging:fincl_subset:test:50",
    "value": "2.1",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PensionAndOtherPostretirementDefinedBenefitPlansCurrentLiabilities",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 434,
    "uid": "fintagging:fincl_subset:test:51",
    "value": "0.2",
    "type": "monetaryItemType",
    "row": "Prior Service Cost | 0.2 | \u2014 | \u2014 | \u2014 | \u2014 | \u2014 | \u2014",
    "gold": "us-gaap:DefinedBenefitPlanAccumulatedOtherComprehensiveIncomeNetPriorServiceCostCreditBeforeTax",
    "gold_rank": 5,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:PriorServiceCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanAccumulatedOtherComprehensiveIncomeNetPriorServiceCostCreditBeforeTax",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:PriorServiceCost",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AccumulatedDefinedBenefitPlansAdjustmentNetPriorServiceCostCreditMember",
     "ok": false
    }
   },
   {
    "n": 435,
    "uid": "fintagging:fincl_subset:test:52",
    "value": "574",
    "type": "monetaryItemType",
    "row": "Segment net income | $ | 620 | $ | 574 | $ | 109 | $ | 1,303",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": 18,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:SegmentReportingInformationIncomeLossAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:SegmentReportingInformationOperatingIncomeLossAbstract",
     "ok": false
    }
   },
   {
    "n": 436,
    "uid": "fintagging:fincl_subset:test:53",
    "value": "2.9",
    "type": "monetaryItemType",
    "row": "Gross Amounts Recognized | $ | 646.7 | $ | 2.9 | $ | 18.5 | $ | 5.4 | $ | 6.9 | $ | 29.7 | $ | 14.9",
    "gold": "us-gaap:DerivativeFairValueOfDerivativeLiability",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueAmounts",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:GrossAmountsRecognized",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanAmountsRecognizedInBalanceSheet",
     "ok": false
    }
   },
   {
    "n": 437,
    "uid": "fintagging:fincl_subset:test:54",
    "value": "3",
    "type": "monetaryItemType",
    "row": "Reclassifications from AOCI \u2013 net of taxes (2) of $ \u2014 , $ 44 , and $( 1 ) Reclassifications from AOCI \u2013 net of taxes (2) of $ \u2014 , $ 44 , and $( 1 ) | \u2014 | ( 150 ) | 3 | ( 147 )",
    "gold": "us-gaap:ReclassificationFromAccumulatedOtherComprehensiveIncomeCurrentPeriodNetOfTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ReclassificationFromAociCurrentPeriodNetOfTaxAttributableToParent",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ReclassificationsOutofAccumulatedOtherComprehensiveIncomeNetOfTax",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ReclassificationFromAociCurrentPeriodNetOfTaxAttributableToParent",
     "ok": false
    }
   },
   {
    "n": 438,
    "uid": "fintagging:fincl_subset:test:55",
    "value": "458",
    "type": "monetaryItemType",
    "row": "Regulatory assets | 458 | 439",
    "gold": "us-gaap:RegulatoryAssetsNoncurrent",
    "gold_rank": 4,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:Regulatory_Assets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssets",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RegulatoryAssetsNetOfRegulatoryLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryAssetsCurrent",
     "ok": false
    }
   },
   {
    "n": 439,
    "uid": "fintagging:fincl_subset:test:56",
    "value": "8022.0",
    "type": "monetaryItemType",
    "row": "Total Regulatory Liabilities Approved for Payment | 8,022.0 | 7,974.5",
    "gold": "us-gaap:RegulatoryLiabilityNoncurrent",
    "gold_rank": 72,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:TotalRegulatoryLiabilitiesApprovedForPayment",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:RegulatoryLiabilities",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:RegulatoryLiabilitiesApprovedForPayment",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:RegulatoryLiabilities",
     "ok": false
    }
   },
   {
    "n": 440,
    "uid": "fintagging:fincl_subset:test:57",
    "value": "1578",
    "type": "monetaryItemType",
    "row": "Total | $ 1,578",
    "gold": "us-gaap:LoansReceivableFairValueDisclosure",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 441,
    "uid": "fintagging:fincl_subset:test:58",
    "value": "3",
    "type": "monetaryItemType",
    "row": "Interest income | 8 | 8 | 3",
    "gold": "us-gaap:InterestIncomeExpenseNonoperatingNet",
    "gold_rank": 34,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestIncome",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestIncomeInterestEarningAsset",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:InterestIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestIncomeInterestEarningAsset",
     "ok": false
    }
   },
   {
    "n": 442,
    "uid": "fintagging:fincl_subset:test:59",
    "value": "1",
    "type": "monetaryItemType",
    "row": "Cash and cash equivalents | $ | \u2014 | $ | 1",
    "gold": "us-gaap:DisposalGroupIncludingDiscontinuedOperationCashAndCashEquivalents",
    "gold_rank": 51,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalents",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsMember",
     "ok": false
    }
   },
   {
    "n": 443,
    "uid": "fintagging:fincl_subset:test:6",
    "value": "1513.1",
    "type": "monetaryItemType",
    "row": "Customer relationships, developed technology and other | 1,511.4 | ( 602.0 ) | 1,513.1 | ( 500.1 )",
    "gold": "us-gaap:FiniteLivedIntangibleAssetsGross",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FiniteLivedCustomerRelationshipsGross",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:IntangibleAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FiniteLivedCustomerRelationshipsGross",
     "ok": false
    }
   },
   {
    "n": 444,
    "uid": "fintagging:fincl_subset:test:60",
    "value": "16",
    "type": "monetaryItemType",
    "row": "Total | $ | 6,383 | $ | 16 | $ | 22,572 | $ | 520 | $ | 28,955 | $ | 536",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleContinuousUnrealizedLossPositionLessThan12MonthsAccumulatedLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 445,
    "uid": "fintagging:fincl_subset:test:62",
    "value": "7.9",
    "type": "monetaryItemType",
    "row": "Actuarial Loss During the Year | $ | 129.2 | $ | 13.4 | $ | 9.3 | $ | 1.2 | $ | 7.6 | $ | 7.9 | $ | 12.1",
    "gold": "us-gaap:OtherComprehensiveIncomeLossPensionAndOtherPostretirementBenefitPlansAdjustmentBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActuarialGainLoss",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_ActuarialLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DefinedBenefitPlanActuarialGainLoss",
     "ok": false
    }
   },
   {
    "n": 446,
    "uid": "fintagging:fincl_subset:test:63",
    "value": "228952",
    "type": "monetaryItemType",
    "row": "Total (1) Total (1) | $ | 228,952 | $ | 205,787 | $ | 23,165",
    "gold": "us-gaap:RecordedUnconditionalPurchaseObligation",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 447,
    "uid": "fintagging:fincl_subset:test:64",
    "value": "1079087",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Assets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 448,
    "uid": "fintagging:fincl_subset:test:65",
    "value": "218.5",
    "type": "monetaryItemType",
    "row": "Current Assets | $ | 6.0 | $ | 79.3 | $ | 21.3 | $ | 14.2 | $ | 3.4 | $ | 1,118.3 | $ | 218.5 | $ | 40.2",
    "gold": "us-gaap:AssetsCurrent",
    "gold_rank": 35,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CurrentAssets",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsCurrent",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Inventories",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsCurrent",
     "ok": true
    }
   },
   {
    "n": 449,
    "uid": "fintagging:fincl_subset:test:66",
    "value": "971",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:PaymentsToAcquireInterestInJointVenture",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 450,
    "uid": "fintagging:fincl_subset:test:67",
    "value": "437",
    "type": "monetaryItemType",
    "row": "2015 | $ | 528 | $ | 524 | $ | 486 | $ | 437 | $ | 395 | $ | 414 | $ | 413 | $ | 414 | $ | 407 | $ | 411 | $ | 8 | 4,235",
    "gold": "us-gaap:ShortdurationInsuranceContractsIncurredClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TaxYear2015Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TaxYear2015Member",
     "ok": false
    }
   },
   {
    "n": 451,
    "uid": "fintagging:fincl_subset:test:68",
    "value": "97",
    "type": "monetaryItemType",
    "row": "Short-term Investments (c) Short-term Investments (c) | $ | 97 | $ | \u2014 | $ | \u2014 | $ | 97 | $ | 100 | $ | \u2014 | $ | \u2014 | $ | 100",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ShortTermInvestments",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ShortTermInvestments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ShortTermInvestments",
     "ok": false
    }
   },
   {
    "n": 452,
    "uid": "fintagging:fincl_subset:test:69",
    "value": "81",
    "type": "monetaryItemType",
    "row": "Operating leases | $ | 73 | $ | 76 | $ | 81",
    "gold": "us-gaap:OperatingLeaseCost",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeasesRentExpenseAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapOperatingLeaseLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OperatingLeasesRentExpenseAbstract",
     "ok": false
    }
   },
   {
    "n": 453,
    "uid": "fintagging:fincl_subset:test:7",
    "value": "1746",
    "type": "monetaryItemType",
    "row": "Other | 1,819 | 1,746 | 1,099",
    "gold": "us-gaap:IncomeTaxReconciliationOtherAdjustments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfOtherAssets1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayable",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ProceedsFromSaleOfOtherAssets1",
     "ok": false
    }
   },
   {
    "n": 454,
    "uid": "fintagging:fincl_subset:test:70",
    "value": "2",
    "type": "monetaryItemType",
    "row": "2023 | 4 | 4 | 2 | 6",
    "gold": "us-gaap:ValuationAllowancesAndReservesDeductions",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingStandardsUpdate202309RetrospectiveMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AccountsPayableDueWithinOneYear",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TaxYear2023Member",
     "ok": false
    }
   },
   {
    "n": 455,
    "uid": "fintagging:fincl_subset:test:71",
    "value": "55",
    "type": "percentItemType",
    "row": "In February 2024, AEP Texas filed a request with the PUCT for a $ 164 million annual base rate increase over its adjusted test year revenues which include interim transmission and distribution rate updates.  AEP Texas\u2019s request is based upon a proposed 10.6 % ROE with a capital structure of 55 % debt and 45 % common equity.  The rate case sought a prudence determination on all capital additions placed in service during the period January 1, 2019 through September 30, 2023.  In July 2024, AEP Texas filed an unopposed settlement agreement with the PUCT.  The settlement agreement included a proposed annual revenue increase of $ 70 million based upon a 9.76 % ROE with a capital structure of 57.5 % debt and 42.5 % common equity.  In addition, the settlement agreement approved the prudency of capital investments placed in service for the period January 1, 2019 through September 30, 2023 and the associated interim revenues collected on those capital investments.  In October 2024, the PUCT issued a final order approving the settlement agreement without modification.",
    "gold": "us-gaap:PublicUtilitiesRequestedDebtCapitalStructurePercentage",
    "gold_rank": 64,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PublicUtilitiesRequestedEquityCapitalStructurePercentage",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DebtToEquityRatio",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PublicUtilitiesApprovedEquityCapitalStructurePercentage",
     "ok": false
    }
   },
   {
    "n": 456,
    "uid": "fintagging:fincl_subset:test:72",
    "value": "993",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 457,
    "uid": "fintagging:fincl_subset:test:73",
    "value": "683",
    "type": "monetaryItemType",
    "row": "2021 | 812 | 756 | 683 | 659 | 151 | 5,712",
    "gold": "us-gaap:ShortdurationInsuranceContractsIncurredClaimsAndAllocatedClaimAdjustmentExpenseNet",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TaxYear2021Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 458,
    "uid": "fintagging:fincl_subset:test:74",
    "value": "27",
    "type": "monetaryItemType",
    "row": "Direct obligations | $ | 8,113 | $ | 25 | $ | 2,435 | $ | 27 | $ | 10,548 | $ | 52",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleContinuousUnrealizedLossPosition12MonthsOrLongerAccumulatedLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ObligationsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalDirectIndebtedness",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:ObligationsMember",
     "ok": false
    }
   },
   {
    "n": 459,
    "uid": "fintagging:fincl_subset:test:75",
    "value": "1.9",
    "type": "monetaryItemType",
    "row": "Cash and cash equivalents | $ | 3.0 | $ | 1.1 | $ | 1.9 | $ | \u2014 | $ | \u2014",
    "gold": "us-gaap:DefinedBenefitPlanFairValueOfPlanAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_CashAndCashEquivalentsAtCarryingValue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashAndCashEquivalentsLineItems",
     "ok": false
    }
   },
   {
    "n": 460,
    "uid": "fintagging:fincl_subset:test:76",
    "value": "79.4",
    "type": "monetaryItemType",
    "row": "Cash, Cash Equivalents and Restricted Cash on the Consolidated Statement of Cash Flows | $ 55.2 | $ 79.4 | $ 40.2",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:CashAndCashEquivalentsAtCarryingAmount",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
     "ok": true
    }
   },
   {
    "n": 461,
    "uid": "fintagging:fincl_subset:test:77",
    "value": "71",
    "type": "monetaryItemType",
    "row": "> 90 to 100 > 90 to 100 | 51,994 | 23,460 | 1,542 | 71 | 16 | 77 | 77,160",
    "gold": "us-gaap:FinancingReceivableExcludingAccruedInterestYearFourOriginatedThreeYearsBeforeCurrentFiscalYear",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeFromContinuingOperations",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinancingReceivableRecordedInvestment90DaysPastDueAndStillAccruing",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:Ltv80To100PercentMember",
     "ok": false
    }
   },
   {
    "n": 462,
    "uid": "fintagging:fincl_subset:test:78",
    "value": "328.2",
    "type": "monetaryItemType",
    "row": "Net Income | $ | 305.6 | $ | 328.2 | $ | 287.8",
    "gold": "us-gaap:NetIncomeLoss",
    "gold_rank": 2,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueOrLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLossAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:NetIncomeLoss",
     "ok": true
    }
   },
   {
    "n": 463,
    "uid": "fintagging:fincl_subset:test:79",
    "value": "159",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:FairValueAssetsMeasuredOnRecurringBasisChangeInUnrealizedGainLoss",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 464,
    "uid": "fintagging:fincl_subset:test:8",
    "value": "1.5",
    "type": "percentItemType",
    "row": "Foreign Debt | \u2014 | 27.1 | \u2014 | \u2014 | 27.1 | 1.5 | %",
    "gold": "us-gaap:DefinedBenefitPlanWeightedAverageAssetAllocations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ForeignCurrencyExchangeRateTranslation1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaapForeignDebtAsAPercentageOfTotalDebt",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DebtInstrumentConvertibleConversionRatio1",
     "ok": false
    }
   },
   {
    "n": 465,
    "uid": "fintagging:fincl_subset:test:80",
    "value": "355.7",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:ValuationAllowancesAndReservesDeductions",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 466,
    "uid": "fintagging:fincl_subset:test:81",
    "value": "5.52",
    "type": "perShareItemType",
    "row": "Diluted Earnings per Common Share Diluted Earnings per Common Share | $ | 6.77 | $ | 6.76 | $ | 5.52",
    "gold": "us-gaap:EarningsPerShareDiluted",
    "gold_rank": 3,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareDiluted",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_DilutedEarningsPerCommonShare",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:EarningsPerShareDiluted",
     "ok": true
    }
   },
   {
    "n": 467,
    "uid": "fintagging:fincl_subset:test:82",
    "value": "8.875",
    "type": "percentItemType",
    "row": "None",
    "gold": "us-gaap:DebtInstrumentInterestRateStatedPercentage",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxRate",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:StockholdersEquityIncludingPortionsAttributableToNoncontrollingInterests",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PercentItemType",
     "ok": false
    }
   },
   {
    "n": 468,
    "uid": "fintagging:fincl_subset:test:83",
    "value": "2243",
    "type": "sharesItemType",
    "row": "Treasury Stock Reacquired | \u2014 | 2,243",
    "gold": "us-gaap:PartnersCapitalAccountUnitsTreasury",
    "gold_rank": 41,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStock treasuryStock",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:TreasuryStockShares",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:TreasuryStock",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:TreasuryStockSharesAcquired",
     "ok": false
    }
   },
   {
    "n": 469,
    "uid": "fintagging:fincl_subset:test:84",
    "value": "100921",
    "type": "monetaryItemType",
    "row": "Consideration for additional 51 % interest in Cindat Joint Venture Consideration for additional | \u200b \u200b | \u200b \u200b | 100,921",
    "gold": "us-gaap:PaymentsToAcquireProductiveAssets",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedPaymentCost",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:PaymentsToAcquireInterestInJointVenture",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:ConsiderationForAcquisitionOfBusiness",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:PaymentsToAcquireInterestInJointVenture",
     "ok": false
    }
   },
   {
    "n": 470,
    "uid": "fintagging:fincl_subset:test:85",
    "value": "1190577",
    "type": "monetaryItemType",
    "row": "Total Operating Expenses | 1,190,577 | 1,121,688 | 1,214,758",
    "gold": "us-gaap:CostsAndExpenses",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenueOrLoss",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingExpenses",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap>TotalOperatingExpenses",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:OperatingExpenses",
     "ok": false
    }
   },
   {
    "n": 471,
    "uid": "fintagging:fincl_subset:test:86",
    "value": "122",
    "type": "monetaryItemType",
    "row": "Total | $ | 185 | $ | 122",
    "gold": "us-gaap:DividendsPreferredStockCash",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap TotalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetsTotalMember",
     "ok": false
    }
   },
   {
    "n": 472,
    "uid": "fintagging:fincl_subset:test:87",
    "value": "34634",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalentsPeriodIncreaseDecreaseIncludingExchangeRateEffect",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryValue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 473,
    "uid": "fintagging:fincl_subset:test:88",
    "value": "16.7",
    "type": "monetaryItemType",
    "row": "2025 | $ | 123.0 | $ | 16.7 | $ | 1.3 | $ | 17.3 | $ | 15.9 | $ | 16.3 | $ | 11.6 | $ | 17.6",
    "gold": "us-gaap:LesseeOperatingLeaseLiabilityPaymentsDueNextRollingTwelveMonths",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementRevenue",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FairValueInputsLevel3Member",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:Revenue",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FairValueMeasurementWithUnobservableInputsReconciliationRecurringBasisAssetTransfersIntoLevel3",
     "ok": false
    }
   },
   {
    "n": 474,
    "uid": "fintagging:fincl_subset:test:89",
    "value": "2",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:UnamortizedDebtIssuanceExpense",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:monetaryItemType",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 475,
    "uid": "fintagging:fincl_subset:test:9",
    "value": "6723473",
    "type": "sharesItemType",
    "row": "On March 20, 2024, our initial public offering (\u201cIPO\u201d) was declared effective and our Class A common stock began trading on the New York Stock Exchange on March 21, 2024. On March 25, 2024, we completed our IPO in which we issued and sold 18,576,527 shares of Class A common stock, including 3,300,000 shares of Class A common stock pursuant to the underwriters\u2019 exercise in full of their over-allotment option, and excluding 6,723,473 shares of Class A common stock sold in the IPO by certain of our existing stockholders, at a public offering price of $ 34.00 per share. We received net proceeds of $ 600.0 million after deducting underwriting discounts and commissions of $ 31.6 million. In connection with the closing of the IPO, all shares of our then-outstanding convertible preferred stock other than Series F-1 preferred stock automatically converted into an aggregate of 67,917,432 shares of Class B common stock and all then-outstanding shares of Series F-1 preferred stock automatically converted into 5,104,017 shares of Class A common stock. Following the IPO, we have three classes of authorized common stock \u2014 Class A common stock, Class B common stock, and Class C common stock.",
    "gold": "us-gaap:SaleOfStockNumberOfSharesIssuedInTransaction",
    "gold_rank": 75,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:CommonStockIssued",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesIssued",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:SharesIssued",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:CommonStockSharesIssued",
     "ok": false
    }
   },
   {
    "n": 476,
    "uid": "fintagging:fincl_subset:test:91",
    "value": "2",
    "type": "monetaryItemType",
    "row": "Total After-tax | 3 | 2 | ( 19 )",
    "gold": "us-gaap:IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeLossFromContinuingOperationsNetOfTax",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:IncomeTaxPaidFederalAfterRefundReceived",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap NetIncomeLoss",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InvestmentCompanyTotalReturnAfterIncentiveFees",
     "ok": false
    }
   },
   {
    "n": 477,
    "uid": "fintagging:fincl_subset:test:92",
    "value": "64",
    "type": "monetaryItemType",
    "row": "Foreign | 87 | ( 23 ) | 64 | 52 | 3 | 55 | 40 | ( 4 ) | 36",
    "gold": "us-gaap:ForeignIncomeTaxExpenseBenefitContinuingOperations",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeTaxExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:ForeignCurrencyTranslationAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap-totalAssets",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DepositsForeign",
     "ok": false
    }
   },
   {
    "n": 478,
    "uid": "fintagging:fincl_subset:test:93",
    "value": "118",
    "type": "monetaryItemType",
    "row": "Future minimum rental income on operating leases relating to the Company\u2019s real estate properties is expected to be $ 118 million, $ 107 million, $ 93 million, $ 72 million and $ 46 million for 2025, 2026, 2027, 2028 and 2029, respectively, and $ 87 million for 2030 and thereafter.",
    "gold": "us-gaap:LessorOperatingLeasePaymentsToBeReceivedNextTwelveMonths",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareholdersEquity",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:OperatingLeasesFutureMinimumPaymentsReceivableThereafter",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap.FutureMinimumNonCancelLeasePayments",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:LessorOperatingLeasePaymentsToBeReceivedThereafter",
     "ok": false
    }
   },
   {
    "n": 479,
    "uid": "fintagging:fincl_subset:test:94",
    "value": "7273",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:StockholdersEquity",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   },
   {
    "n": 480,
    "uid": "fintagging:fincl_subset:test:95",
    "value": "1052",
    "type": "monetaryItemType",
    "row": "Asset-backed securities | 358 | \u2014 | 1,052 | 13 | 1,410 | 13",
    "gold": "us-gaap:DebtSecuritiesAvailableForSaleContinuousUnrealizedLossPosition12MonthsOrLonger",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AssetBackedSecuritiesMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:AssetsAcquiredUnderSecuritizationArrangements",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:AssetBackedSecuritiesMember",
     "ok": false
    }
   },
   {
    "n": 481,
    "uid": "fintagging:fincl_subset:test:96",
    "value": "23",
    "type": "monetaryItemType",
    "row": "Interest rate contracts | 5 | 23 | \u2014 | ( 23 ) | 5",
    "gold": "us-gaap:DerivativeAssetFairValueGrossLiabilityAndObligationToReturnCashOffset",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestRateContractsIncomeOrExpense",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:InterestRateContractMember",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DerivativeFinancial Instruments-Net",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:InterestRateContractMember",
     "ok": false
    }
   },
   {
    "n": 482,
    "uid": "fintagging:fincl_subset:test:97",
    "value": "2.5",
    "type": "monetaryItemType",
    "row": "Interest on Lease Liabilities Interest on Lease Liabilities | 11.9 | 1.4 | \u2014 | 1.8 | 2.5 | 0.9 | 0.7 | 1.4",
    "gold": "us-gaap:FinanceLeaseInterestExpense",
    "gold_rank": 61,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:InterestOnLeaseLiabilities",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseInterestExpense",
     "ok": true
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap_InterestOnLeaseLiabilities",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:FinanceLeaseInterestExpense",
     "ok": true
    }
   },
   {
    "n": 483,
    "uid": "fintagging:fincl_subset:test:98",
    "value": "4557",
    "type": "monetaryItemType",
    "row": "Direct obligations | $ | 4,557 | $ | 4,521 | $ | 851 | $ | 832 | $ | 1 | $ | 1 | $ | 8 | $ | 8 | $ | 5,417 | $ | 5,362",
    "gold": "us-gaap:HeldToMaturitySecuritiesDebtMaturitiesWithinOneYearNetCarryingAmount",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:IncomeStatementLineItem",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:LiabilitiesAssumed1",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:DirectObligationsOfOthers",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:DirectObligations",
     "ok": false
    }
   },
   {
    "n": 484,
    "uid": "fintagging:fincl_subset:test:99",
    "value": "33.8",
    "type": "monetaryItemType",
    "row": "None",
    "gold": "us-gaap:DefinedBenefitPlanAccumulatedOtherComprehensiveIncomeNetPriorServiceCostCreditBeforeTax",
    "gold_rank": null,
    "qwen2.5-3b__closed": {
     "pred": "us-gaap:ShareBasedCompensation",
     "ok": false
    },
    "qwen2.5-3b__tools_noorac": {
     "pred": "us-gaap:AccountingPoliciesAbstract",
     "ok": false
    },
    "qwen2.5-7b__closed": {
     "pred": "us-gaap:NetIncome",
     "ok": false
    },
    "qwen2.5-7b__tools_noorac": {
     "pred": "us-gaap:MonetaryItem",
     "ok": false
    }
   }
  ]
 },
 "oracle_check": {
  "items": 484,
  "given_type_equals_gold_type": 484
 },
 "dedup": {
  "records": 11401,
  "unique": 10457,
  "text_joins": 944,
  "id_joins": 248,
  "review_pairs": 6
 },
 "published": [
  {
   "system": "GPT-4o",
   "score": 18.3
  },
  {
   "system": "Llama-3.1-8B-Instruct",
   "score": 9.1
  }
 ],
 "published_note": "FinTagging paper (arXiv:2505.20650v5), Table 8, FinCL accuracy. Full gated test set and their own retriever, so not directly comparable with our runs on the public subset."
};
