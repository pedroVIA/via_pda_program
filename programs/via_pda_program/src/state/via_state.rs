use anchor_lang::prelude::*;

#[account]
#[derive(InitSpace)] // automatically calculate the space required for the struct
pub struct ViaState {
    pub bump: u8,         // 1 byte
    pub authority: Pubkey, // 32 bytes
    #[max_len(100)] // set a max length for the data field
    pub data: String,     // 4 bytes + 100 bytes
}