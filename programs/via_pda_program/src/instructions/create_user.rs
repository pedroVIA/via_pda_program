use crate::state::*;
use anchor_lang::prelude::*;

#[derive(Accounts)]
pub struct CreateUser<'info> {
    #[account(mut)]
    pub user: Signer<'info>,

    #[account(
        init,
        payer = user,
        space = ViaState::INIT_SPACE,
        seeds = [
            b"USER",
            user.key().as_ref(),
        ],
        bump
    )]
    pub user_account: Account<'info, ViaState>,
    pub system_program: Program<'info, System>,
}

pub fn create_user(ctx: Context<CreateUser>, data: String) -> Result<()> {
    *ctx.accounts.user_account = ViaState {
        bump: ctx.bumps.user_account,
        authority: ctx.accounts.user.key(),
        data,
    };
    Ok(())
}