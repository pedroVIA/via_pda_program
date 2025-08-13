import * as anchor from '@coral-xyz/anchor';
import { PublicKey } from '@solana/web3.js';

async function main() {
    console.log('🚀 Starting close_user script...');

    // Configure the client to use the local cluster
    const provider = anchor.AnchorProvider.env();
    anchor.setProvider(provider);

    // Use anchor workspace to get the program
    const program = anchor.workspace.viaPdaProgram;
    const payer = provider.wallet.publicKey;

    console.log('📋 Program ID:', program.programId.toString());
    console.log('👤 Payer:', payer.toString());

    // Derive the PDA for the user's account
    const [userAccountAddress, bump] = PublicKey.findProgramAddressSync(
        [Buffer.from('USER'), payer.toBuffer()], 
        program.programId
    );

    console.log('🔑 User PDA Address:', userAccountAddress.toString());
    console.log('🎯 PDA Bump:', bump);

    try {
        // Display current account data before closing
        console.log('📊 Fetching current account data...');
        const userAccount = await program.account.viaState.fetch(userAccountAddress);
        console.log('📋 Current account data:');
        console.log('   - Authority:', userAccount.authority.toString());
        console.log('   - Data:', userAccount.data);
        console.log('   - Bump:', userAccount.bump);

        // Close user account
        console.log('🗑️  Closing user account...');
        const txSignature = await program.methods
            .closeUser()
            .accounts({
                user: payer,
                userAccount: userAccountAddress,
            })
            .rpc();

        console.log('🎉 Transaction signature:', txSignature);

        // Verify the account has been closed
        console.log('🔍 Verifying account closure...');
        const closedAccount = await program.account.viaState.fetchNullable(userAccountAddress);
        
        if (closedAccount === null) {
            console.log('✅ Account successfully closed and lamports returned!');
        } else {
            console.log('❌ Account still exists after close operation');
        }

    } catch (error) {
        console.error('❌ Error closing user:', error);
        
        if (error.logs) {
            console.log('📋 Transaction logs:');
            error.logs.forEach(log => console.log('  ', log));
        }
    }
}

main().catch(console.error);