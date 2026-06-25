function setupLeaveRejoin(bot, createBot) {
    // Leave/rejoin disabled. Bot stays connected indefinitely.
    bot.once('spawn', () => {
        console.log('[AFK] Leave/Rejoin disabled. Staying connected.');
    });
}
module.exports = setupLeaveRejoin;
