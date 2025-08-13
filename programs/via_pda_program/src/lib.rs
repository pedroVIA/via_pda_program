#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;
mod instructions;
mod state;
use instructions::*;

declare_id!("FJd1iRnjTo62djxZCzMD26chH7K5J3xEY9bXZSd2QqTH");

#[program]
pub mod via_pda_program {
    use super::*;

    pub fn create_user(ctx: Context<CreateUser>, data: String) -> Result<()> {
        create_user::create_user(ctx, data)
    }

    pub fn close_user(ctx: Context<CloseUser>) -> Result<()> {
        close_user::close_user(ctx)
    }
}
