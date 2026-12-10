import json, re
S = {}
S['hook'] = """Imagine waking up tomorrow morning and finding out that the government has deposited one million dollars into your bank account.
Not just yours. Everyone's.
Your parents have a million dollars. Your neighbors have a million dollars. Your teachers, your friends, your coworkers, even the person delivering your pizza has a million dollars.
Suddenly, nobody needs to worry about rent. Nobody needs to struggle to pay their bills.
You could buy a new car, travel around the world, purchase a beautiful house and finally live the life you've always wanted.
Sounds like paradise, right?
But what if I told you that within a surprisingly short period of time, that million dollars might not make you rich at all? In fact, your life could become even more expensive than it is today.
And here's the strangest part. Governments actually have the ability to create new money. So why don't they just create enough to eliminate poverty, pay everyone's debts and make the entire population wealthy?
Is there something they're not telling us?
Well, the answer reveals one of the most important secrets about how the modern economy actually works. And it all comes down to one simple difference: having more money is not the same as being richer.
Let's understand why."""
S['who'] = """First, let's understand something. Where does money actually come from?
Most people imagine money being printed inside a giant government building, with machines running day and night, producing millions of dollars in cash. But that's not exactly how the modern financial system works.
In the United States, physical dollar bills are produced by the Bureau of Engraving and Printing, which is part of the US Treasury Department. Coins are produced by the US Mint.
But the Federal Reserve, America's central bank, plays a major role in managing the country's monetary system. It can influence the amount of money in the economy through financial transactions, interest rates and other monetary policy tools.
And here's something even more interesting. Most money today doesn't exist as physical cash. It exists as numbers in bank accounts. When commercial banks make loans, they can create new bank deposits in the process.
So money is not simply paper being printed and handed to people. It's part of a much larger financial system.
And if you're wondering why governments don't just use this ability to make everyone wealthy, there's a very important reason. Money itself isn't the thing that makes a country rich."""
S['town'] = """Let's imagine a small town. This town has one hundred people. There is one supermarket, one bakery, one gas station and a limited number of houses.
The supermarket has one hundred loaves of bread available. Each loaf costs two dollars. So, if everyone has enough money, people can buy the bread they need.
Now imagine the government suddenly gives every person in this town one hundred thousand dollars. Everyone becomes financially richer on paper.
But here's the problem. Did the supermarket suddenly receive more bread? Did the bakery magically produce more food? Did the town suddenly get more houses? Did someone create more gasoline?
No. There are still only one hundred loaves of bread. But now one hundred people have significantly more money to spend.
Imagine everyone rushing to buy the available bread. The supermarket realizes that demand is much higher than supply. If it can raise prices, it may do so. And suddenly, the same loaf of bread that cost two dollars could cost ten, twenty or even more, depending on how severe the shortage is.
The exact price isn't predictable, but the underlying problem is clear. There is more money competing for the same amount of goods. This is one way inflation can happen.
And this is the fundamental problem with the idea of making everyone rich by simply creating more money. You can create dollars. But you cannot instantly create more houses, food, doctors, cars, electricity or oil.
Money can be created. Real resources cannot be created just by printing it."""
S['power'] = """Now let's understand inflation in everyday life. Imagine you have one hundred dollars. You go to a supermarket and buy groceries for your family. You purchase milk, eggs, bread, vegetables and a few other necessities. At the end, you've spent almost the entire hundred.
Now imagine that prices across the economy double. You still have one hundred dollars. But the groceries that previously cost one hundred now cost two hundred.
Your bank account hasn't changed. You still have the same amount of money. But your purchasing power has fallen.
This is what makes inflation so frustrating. You don't necessarily see your money disappearing. You simply discover that it buys less than it used to.
And that's why economists pay attention not only to how much money exists, but also to what that money can actually purchase. A country can have more dollars circulating in its economy without its people becoming proportionally wealthier.
Because the real measure of wealth is not just the number printed on your bank balance. It's what you can afford with it."""
S['history'] = """And this isn't just a hypothetical situation. History has given us some extraordinary examples of what can happen when a country's currency loses confidence and prices spiral out of control.
Let's look at Germany after World War One. In the early 1920s, Germany experienced one of the most famous episodes of hyperinflation in modern history. The country was facing enormous financial pressures, including war-related obligations, economic disruption and political instability. The government increasingly relied on money creation to meet its financial needs.
The result was a catastrophic collapse in the purchasing power of the German mark. Prices rose so rapidly that people struggled to spend their money before it lost even more value.
Imagine receiving your salary and discovering that the money couldn't buy nearly as much as it could just days earlier. People carried bundles of banknotes to buy everyday necessities. The money itself became almost meaningless.
And Germany wasn't the only example. Zimbabwe experienced another devastating hyperinflation episode in the two thousands. Prices increased at extraordinary rates, and the country's currency eventually became practically unusable for ordinary transactions. People lost confidence in their money.
These examples weren't caused by printing money alone in isolation. War, collapsing production, government finances, economic disruption and loss of confidence all played important roles.
But they demonstrate something extremely important. When money creation becomes disconnected from the real productive capacity of an economy, the consequences can be devastating."""
S['controls'] = """Now, some of you might be thinking: okay, I understand that printing money can increase prices. But why not print money and simply make laws preventing businesses from increasing prices? For example, if bread costs two dollars today, why not make it illegal to charge more than two dollars?
That sounds like a solution. But there's another problem.
Let's return to our supermarket. The government says bread must remain two dollars. But now imagine that the cost of producing bread increases. The bakery has to pay more for flour, electricity, transportation and workers. Eventually, producing bread for two dollars might become unprofitable. The bakery may reduce production or stop selling certain products.
Now imagine the same thing happening across the economy. Businesses may struggle to keep shelves stocked. People have money, but the products they want are unavailable.
This is why simply controlling prices doesn't automatically solve shortages. Price controls can sometimes serve specific purposes, but if prices are held below sustainable levels for too long, shortages and other unintended consequences can develop.
So the problem isn't simply how much money people have. It's also whether the economy can produce enough goods and services to meet people's needs."""
S['why'] = """If printing too much money can be dangerous, why do governments and central banks create money in the first place? Because money creation and monetary policy can serve important economic purposes.
Imagine a country experiencing a major recession. Businesses are closing. People are losing their jobs. Consumers are afraid to spend. Companies aren't investing. The economy is slowing down.
In situations like these, central banks can use monetary policy to encourage borrowing, investment and economic activity. For example, the Federal Reserve can lower interest rates to make borrowing less expensive. It can also purchase financial assets through a process known as quantitative easing. This can help lower longer-term borrowing costs and support economic activity.
Governments can also use fiscal policy, such as spending on infrastructure, public services and targeted financial assistance.
And here's the important distinction. If an economy has unemployed workers, unused factories and resources that aren't being fully utilized, additional spending can help increase production without necessarily creating the same inflationary pressure that would occur in an economy already operating at full capacity.
So creating money or expanding spending isn't automatically bad. The real question is how much additional spending the economy can support without creating excessive inflation. It's a balancing act. Too little economic support can make a recession worse. Too much demand relative to available supply can push prices higher. And getting that balance right is one of the biggest challenges in economics."""
S['wealth'] = """Now we've reached the most important part of this entire video. If printing money doesn't automatically make a country wealthy, what does? The answer is productivity.
Think about it. A country becomes wealthier when it can produce more valuable goods and services. When farmers grow more food. When factories manufacture more products. When doctors provide better healthcare. When engineers build better technology. When businesses become more efficient. When workers develop valuable skills. When transportation, electricity and infrastructure improve. All these things increase the real productive capacity of an economy.
Imagine two countries. Country A has a trillion dollars in circulation but produces very little. Country B has a smaller amount of money but produces enormous quantities of food, technology, medicine, vehicles and services. Which country is actually wealthier?
The answer is not necessarily the one with more money. It's the one with greater real economic output and the ability to provide goods and services that people value.
Money is a way of measuring and exchanging economic value. It isn't a magical machine that creates that value. And that's why countries focus on education, innovation, infrastructure, investment and productivity. Because long-term prosperity depends on building an economy that can actually produce more."""
S['twist'] = """So let's go back to our original question. If governments can print money, why can't they make everyone rich?
They can certainly create more money. They can distribute financial assistance. They can fund public services. They can invest in infrastructure and help people during difficult economic periods. And these policies can genuinely improve people's lives.
But they cannot simply create unlimited purchasing power without considering what the economy can actually provide. If everyone's bank balance increases but the number of houses, cars, doctors, groceries and other resources stays the same, the extra money may simply push prices higher. And when prices rise faster than incomes, people can end up no better off than before. Sometimes, they may even be worse off.
The real secret of wealth isn't having more pieces of paper or bigger numbers in your bank account. It's having access to more real opportunities, better products, better services and a more productive economy.
Because you can print a trillion dollars overnight. But you cannot print a trillion dollars' worth of real wealth overnight."""
S['outro'] = """Now here's something I want you to think about. If you were in charge of the US economy, would you give every American one hundred thousand dollars tomorrow? Or would you invest that money into building more houses, hospitals, schools, businesses and infrastructure?
Which approach do you think would actually make people's lives better in the long run? Let us know in the comments.
And if you enjoy discovering how money, wealth and the world economy really work, subscribe to the channel. Because understanding money is the first step towards understanding the world around you.
Thanks for watching. This video is for educational and informational purposes only. It does not constitute financial or investment advice."""
out = []
for key, txt in S.items():
    sents = re.split(r'(?<=[.?!])\s+', txt.replace('\n', ' '))
    cur, n = [], 0; k = 1
    for s in sents:
        w = len(s.split())
        if cur and n + w > 55:
            out.append({'id': f'{key}{k}', 'text': ' '.join(cur)}); k += 1; cur, n = [], 0
        cur.append(s); n += w
    if cur: out.append({'id': f'{key}{k}', 'text': ' '.join(cur)})
json.dump(out, open('script.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(out), 'scenes', sum(len(o['text'].split()) for o in out), 'words')
