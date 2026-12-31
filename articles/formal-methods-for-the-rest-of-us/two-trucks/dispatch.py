def fits(a, b, c, capacity):
    return max(a, b, c) <= capacity and a + b + c <= 2 * capacity
