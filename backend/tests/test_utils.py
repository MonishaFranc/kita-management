from utils import calculate_age


def test_calculate_age():
    result = calculate_age(2021, 2026)

    assert result == 5