"""Run repository checks without personal inputs or account access."""
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent


def run(*command):
    print('+ ' + ' '.join(map(str, command)), flush=True)
    subprocess.run(command, cwd=ROOT, check=True)


if __name__ == '__main__':
    try:
        for day in sorted((ROOT / 'days').glob('day[0-9][0-9]')):
            # Separate processes prevent identically named solution modules colliding.
            run(sys.executable, '-m', 'unittest', 'discover', '-s', str(day / 'python'))
        run(sys.executable, '-m', 'unittest', 'discover', '-s', 'scripts', '-p', 'test_*.py')
        tests = sorted(str(path) for path in (ROOT / 'days').glob('day*/typescript/solution.test.ts'))
        run('node', '--import', 'tsx', '--test', *tests)
        run(shutil.which('npm') or 'npm', 'run', 'typecheck')
    except subprocess.CalledProcessError as error:
        sys.exit(error.returncode)
