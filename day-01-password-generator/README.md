# Day 1 — Password generator

A Python CLI that generates cryptographically random passwords using
`secrets`.

## Run

```bash
python3 password_generator.py            # one 16-char password
python3 password_generator.py -l 12 --no-symbols -n 2
python3 password_generator.py -l 8 --no-digits --no-symbols
```

## Options

- `-l / --length` — password length (default: 16)
- `--no-symbols` — exclude symbols
- `--no-digits` — exclude digits
- `-n / --count` — how many passwords to generate (default: 1)
