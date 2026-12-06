"""Exercise all numbered migrations and synthetic fixtures in a disposable SQLite database."""
import pathlib, sqlite3
db=sqlite3.connect(':memory:')
for path in sorted(pathlib.Path('database/migrations').glob('*.sql')):
    db.executescript(path.read_text())
seed=pathlib.Path('scripts/sandbox/seed.sql').read_text()
db.executescript(seed)
db.executescript(seed)
assert db.execute('PRAGMA foreign_key_check').fetchall()==[]
assert db.execute("SELECT COUNT(*) FROM users WHERE email LIKE '%@proinspect.test' AND active=1 AND verified_at IS NOT NULL").fetchone()[0]==8
assert db.execute("SELECT COUNT(*) FROM users WHERE email NOT LIKE '%@proinspect.test' AND NOT (id='usr_guest_booking_system' AND email='guest-bookings@proinspect.invalid' AND active=0)").fetchone()[0]==0
assert db.execute("SELECT COUNT(*) FROM staff_profiles WHERE role='administrator'").fetchone()[0]==1
assert db.execute("SELECT COUNT(*) FROM subscriptions WHERE plan_code='sandbox_fixture'").fetchone()[0]==2
assert db.execute("SELECT COUNT(*) FROM sessions").fetchone()[0]==0
assert db.execute("SELECT COUNT(*) FROM payments").fetchone()[0]==0
assert db.execute("SELECT marker FROM sandbox_environment").fetchone()[0]=='proinspect-rebuild-synthetic-only-v1'
print('PASS synthetic fixture schema, repeatability, role counts and zero financial records')
