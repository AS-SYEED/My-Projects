"""Day 1 — Password generator (Python CLI)."""

import argparse
import secrets
import string


def generate_password(length: int, use_symbols: bool, use_digits: bool = True) -> str:
    """Generate a cryptographically random password."""
    alphabet = string.ascii_letters
    if use_digits:
        alphabet += string.digits
    if use_symbols:
        alphabet += string.punctuation
    if length < 1:
        raise ValueError("length must be at least 1")
    return "".join(secrets.choice(alphabet) for _ in range(length))


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate a random password.")
    parser.add_argument("-l", "--length", type=int, default=16,
                        help="password length (default: 16)")
    parser.add_argument("--no-symbols", action="store_true",
                        help="exclude symbols")
    parser.add_argument("--no-digits", action="store_true",
                        help="exclude digits")
    parser.add_argument("-n", "--count", type=int, default=1,
                        help="how many passwords to generate (default: 1)")
    args = parser.parse_args()

    for _ in range(args.count):
        print(generate_password(args.length,
                                use_symbols=not args.no_symbols,
                                use_digits=not args.no_digits))


if __name__ == "__main__":
    main()
