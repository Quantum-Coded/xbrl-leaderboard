# Sphinx configuration for the XBRL Leaderboard documentation (layout follows the FinLoRA docs).
# Build: cd docs/source && sphinx-build -b html . ../build
project = "XBRL Leaderboard"
author = "Dev Gaglani and Stavan Desai"
copyright = "2026, Dev Gaglani and Stavan Desai"
release = "0.2"
master_doc = "index"
extensions = ["sphinx.ext.mathjax", "sphinx.ext.githubpages"]
html_theme = "sphinx_rtd_theme"
html_static_path = ["_static"]
html_context = {"display_github": True, "github_user": "Quantum-Coded", "github_repo": "xbrl-leaderboard",
                "github_version": "main", "conf_py_path": "/docs/source/"}
numfig = True
