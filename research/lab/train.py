"""UNCONFIGURED experiment script. This is the only file autoresearch may edit.

The placeholder fails closed so a migration cannot fabricate a run.
"""

from __future__ import annotations

import sys


def main() -> int:
    print(
        "UNCONFIGURED: research/lab/train.py will not run until program.md "
        "is human-approved and prepare.py implements a real harness. "
        "No metric was computed.",
        file=sys.stderr,
    )
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
