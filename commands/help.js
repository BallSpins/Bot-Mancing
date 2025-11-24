const { EmbedBuilder } = require('discord.js')

module.exports = async (msg) => {
  const helpEmbed = new EmbedBuilder()
    .setTitle('Command List')
    .setColor('#00aaff')
    .setDescription('Daftar command yang tersedia di Bot Mancing:')
    .addFields(
      { name: '!shop', value: 'Melihat daftar Rod dan Bait yang tersedia.', inline: false },
      { name: '!buy `<id>` `[qty]`', value: 'Membeli item berdasarkan ID. Qty opsional.', inline: false },
      { name: '!equip `<rod_id>`', value: 'Memakai rod tertentu.', inline: false },
      { name: '!profile', value: 'Melihat profil kamu (Level, XP, uang, inventory).', inline: false },
      { name: '!fish `[bait_id]`', value: 'Memancing. Gunakan bait untuk bonus rarity.', inline: false }
    )
    .setFooter({ text: 'Bot Mancing' })
    .setTimestamp();

  msg.channel.send({ embeds: [helpEmbed] });
}