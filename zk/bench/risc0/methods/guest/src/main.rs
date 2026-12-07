// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
use bench_core::{run, Op};
use risc0_zkvm::guest::env;

fn main() {
    let op: Op = env::read();
    let journal = run(&op);
    env::commit(&journal);
}
