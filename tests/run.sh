#!/bin/bash
set -eu
export HERMES_HOME=$(mktemp -d)
export PYTHONDONTWRITEBYTECODE=1
export PYTHONPATH="$PWD:${HERMES_SRC:-$HOME/.hermes/hermes-agent}"
python_bin=${HERMES_PYTHON:-$(python3 -c 'import json,glob,os; print(json.load(open(glob.glob(os.path.expanduser("~/.hermes/installs/*/facts.json"))[0]))["packages"]["venv"]["environment"]+"/bin/python")')}
"$python_bin" tests/backend.py "$@"
"$python_bin" tests/worker.py
