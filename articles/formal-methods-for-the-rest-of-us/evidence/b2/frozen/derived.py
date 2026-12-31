def reference(a, b, c, capacity):
    smallest, middle, largest = sorted((a, b, c))
    return largest <= capacity and smallest + middle <= capacity


if __name__ == '__main__':
    cases = [
        ((1, 1, 1, 1), False),  # Three orders need three trucks.
        ((1, 1, 1, 2), True),   # Smallest feasible capacity.
        ((2, 3, 5, 5), True),   # Both trucks exactly full.
        ((5, 2, 3, 5), True),   # Order position is irrelevant.
        ((4, 4, 4, 6), False),  # Total fits, but no pair fits.
        ((1, 1, 7, 6), False),  # One order exceeds capacity.
        ((1, 2, 3, 6), True),   # One truck can stay empty.
        ((3, 3, 5, 5), False),  # Smallest pair exceeds capacity by one.
        ((2, 2, 5, 5), True),   # Largest order fills a truck.
    ]
    for inputs, expected in cases:
        actual = reference(*inputs)
        assert actual is expected, (inputs, expected, actual)
    print(f'{len(cases)} tests passed')
