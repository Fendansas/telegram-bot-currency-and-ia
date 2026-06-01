const { Telegraf } = require('telegraf');
const axios = require('axios');
const OpenAI = require("openai");
require('dotenv').config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: OPENAI_API_KEY,
});

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);
const CITY = 'Гродно';
const API_URL = `https://belarusbank.by/api/kursExchange?city=${CITY}`;



bot.start((ctx) => {
   return ctx.reply('Привет нажми на кнопку',{
       reply_markup: {
           keyboard: [
               [
                   { text: 'USD' },
                   { text: 'EUR' },
                   { text: 'PLN' },
                   { text: 'RUB' }
               ]
           ],
           resize_keyboard: true
       }
   });
});

bot.hears('USD', async (ctx)=>{
    try {
        const currencyOdj = await axios.get(API_URL);
        const firstOffice = currencyOdj.data[0];
        if (firstOffice) {
            return ctx.reply(`USD покупка: ${firstOffice.USD_in}, USD продажа: ${firstOffice.USD_out}`,{
                reply_markup: {
                    keyboard: [
                        [
                            { text: 'USD' },
                            { text: 'EUR' },
                            { text: 'PLN' },
                            { text: 'RUB' }
                        ]
                    ],
                    resize_keyboard: true
                }
            });
        } else {
            return ctx.reply('Нет данных о курсах');
        }
    } catch (error){
        return ctx.reply(error);
    }
});

bot.hears('EUR', async (ctx)=>{
    try {
        const currencyOdj = await axios.get(API_URL);
        const firstOffice = currencyOdj.data[0];
        if (firstOffice) {
            return ctx.reply(`EUR покупка: ${firstOffice.EUR_in}, EUR продажа: ${firstOffice.EUR_out}`,{
                reply_markup: {
                    keyboard: [
                        [
                            { text: 'USD' },
                            { text: 'EUR' },
                            { text: 'PLN' },
                            { text: 'RUB' }
                        ]
                    ],
                    resize_keyboard: true
                }
            });
        } else {
            return ctx.reply('Нет данных о курсах');
        }

    } catch (error){
        return ctx.reply(error);
    }

})

bot.hears('PLN', async (ctx)=>{
    try {
        const currencyOdj = await axios.get(API_URL);
        const firstOffice = currencyOdj.data[0];
        if (firstOffice) {
            return ctx.reply(`PLN покупка: ${firstOffice.PLN_in}, PLN продажа: ${firstOffice.PLN_out}`,{
                reply_markup: {
                    keyboard: [
                        [
                            { text: 'USD' },
                            { text: 'EUR' },
                            { text: 'PLN' },
                            { text: 'RUB' }
                        ]
                    ],
                    resize_keyboard: true
                }
            });
        } else {
            return ctx.reply('Нет данных о курсах');
        }

    } catch (error){
        return ctx.reply(error);
    }

})

bot.hears('RUB', async (ctx)=>{
    try {
        const currencyOdj = await axios.get(API_URL);
        const firstOffice = currencyOdj.data[0];
        if (firstOffice) {
            return ctx.reply(`RUB покупка: ${firstOffice.RUB_in}, RUB продажа: ${firstOffice.RUB_out}`,{
                reply_markup: {
                    keyboard: [
                        [
                            { text: 'USD' },
                            { text: 'EUR' },
                            { text: 'PLN' },
                            { text: 'RUB' }
                        ]
                    ],
                    resize_keyboard: true
                }
            });
        } else {
            return ctx.reply('Нет данных о курсах');
        }

    } catch (error){
        return ctx.reply(error);
    }

})

bot.on("text", async (ctx) => {
    const response = await client.chat.completions.create({
        model: "openrouter/free",

        messages: [
            {
                role: "user",
                content: ctx.message.text
            }
        ]
    });

    await ctx.reply(response.choices[0].message.content);
});

bot.startPolling();