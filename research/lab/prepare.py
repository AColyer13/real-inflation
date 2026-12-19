"""UNCONFIGURED evaluation harness. Human-owned and immutable.

This placeholder fails closed. It does not download data, score a model,
or write a metric.
"""

from __future__ import annotations

import sys


def main() -> int:
    print(
        "UNCONFIGURED: research/lab/prepare.py has no approved dataset, "
        "metric, or harness. program.md is DRAFT/BLOCKED.",
        file=sys.stderr,
    )
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
