#!/usr/bin/env python3
"""Make link-preview JPEGs from story illustrations. Uses macOS sips; run locally, commit the results."""
import subprocess
from generate import ROOT


def main():
    target = ROOT / 'assets/social'
    target.mkdir(exist_ok=True)
    made = 0
    for source in sorted((ROOT / 'assets/illustrations').glob('*.svg')):
        card = target / (source.stem + '.jpg')
        if card.exists():  # Delete a card to remake it.
            continue
        subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '70', '-Z', '1200', str(source), '--out', str(card)],
                       check=True, stdout=subprocess.DEVNULL)
        made += 1
    print(f'Made {made} link-preview images.')


if __name__ == '__main__':
    main()
