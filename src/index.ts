import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say, client}) =>{
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}>`)
            await client.reactions.add({
                channel: event.channel,
                name: 'heart',
                timestamp: event.event_ts
            })
        }
    });

    app.command('/make-it-meow', async ({command, ack, respond}) =>{
        await ack()

        await respond(`meowwwwwwwwwwwww`)

    });

    await app.start(process.env.PORT || 3000);
    app.logger.info('Running')
})();