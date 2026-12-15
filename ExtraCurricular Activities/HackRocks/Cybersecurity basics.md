### Introduction to cybersecurity

1  Introduction
  1.1  Web Tracking
  1.2  Data collection
2  Computer security: the beginning
  2.1  The 80s and 90s: great hackers of history
    2.1.1  John Draper - Captain Crunch
    2.1.2  Kevin Poulsen - Dark Dante
    2.1.3  The Morris Worm and the first worldwide internet incident
    2.1.4  Kevin Mitnick
3  The new millennium and the professionalization of hacking
  3.1  The new cold war: cyberwar and cyberespionage

# 1 Introduction
According to several recent studies, almost 75% of users check their cellphone within 5 minutes of waking up, this percentage increases to 90% for younger people. This action will most than likely include visiting a social network, an instant messaging application or checking our E-mail. Soon after, we will visit the website of our favorite newspaper or listen to some music.

Without being aware of it, just half an hour after returning from Morpheus\'s embrace, we would have had half a dozen or more interactions in the digital world and we will have already generated an important amount of information. We will also have taken some risks and made some decisions regarding our cybersecurity.

In the traditional and physical world, it seems logical to mistrust someone who offers us a suspiciously cheap, late-model smartphone on the street, a Nigerian prince who wants to sell us a winning lottery ticket, or our usual bank office with a poster on the door containing spelling mistakes. And yet, as hard as it may be to believe, the previous examples are real Internet scams of which thousands of users around the world fall victim to every year.

We have internalized all these precautions and misgivings to survive in daily life, but the question is: **Are we prepared to do this in the digital world**?

Do not worry; Hackrocks is here to help you!

**The digital world and its dangers**

As you read these lines, you are part of the more than 3.8 billion people connected to the Internet around the world, generating information every time that:

- You connect to a Wi-Fi network.
- You make a query in Google or any other search engine.
- You click on a link.
- You register or use a website or application.
- You send or receive an E-mail or a message from an instant messaging app.
- You make an on-line purchase.
- You publish any content on a social network.

The data speaks for itself: we often underestimate the amount of information we generate and, above all, its value. However, it is common for many users to ask themselves: if I do not have important information, who is going to want it, or who is going to want to attack me?

The short answer is: A LOT of people and institutions want this information, and are in fact willing to pay plenty of money for it and sometimes use methods of dubious ethics. But let\'s look at it from another point of view, that of **privacy**, which is probably the most important characteristic we must preserve when talking about our cybersecurity.

In an environment like the one we live in, which is increasingly global and digital, practically any action we take can pose a threat to our privacy and data:

- We can receive phishing or malware attacks, specifically ransomware, through E-mail.
    
- When we use our phone, it can be infected by a malicious camouflaged app (what is known as a trojan), and become dormant while waiting to steal, for example, our banking credentials. New variants of malware have been recently found which are capable of stealing these credentials even when they are protected by two-step mechanisms (SMS or codes sent to the phone).
    
- By using a simple, weak password in your E-mail, an attacker can take control of a large part of your life. For example, an attacker could access our social networks and many other services, since many of them use E-mail to check our identity when we use the \'Remember password\' option. In fact, a mechanism as simple as this one led to cases as notorious as the hacking of the Facebook accounts of Mark Zuckerberg himself, or the Twitter accounts of Barack Obama.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/twitter_barack_obama.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/twitter_barack_obama.png)

**Figure 1:** Barack Obama\'s Twitter account hacked and used to carry out a scam based on crypto currencies.

We will analyze these threats more in depth during the rest of the topics in the itinerary. Here are some of the most important ones.

## 1.1 Web Tracking

Any user has usually experienced how Internet advertisements seem to follow you from site to site, and how these refer to products we have been consulting before (if you are also wondering if your phone is listening to you, Hackrocks has the answer, but not in this section... 😉).

This tracking is possible through small portions of data that are constantly stored in our browser called cookies. Although they may seem harmless or annoying to you, the truth is that they can be more dangerous than they seem: take a look at our \'Did you know that\...?

Although websites in the European Union are required to report the use of cookies and what information is collected in them, the truth is that, as you have probably seen, few people pay attention to this action beyond accepting them. In fact, many websites will not let you continue if you do not accept their cookies policy, so in practice this regulation is proving to be of little use when ensuring user privacy.

Later on we will learn how we can protect ourselves from these abusive practices and keep, as far as possible, our tastes and preferences safe from prying eyes and large corporations.

## 1.2 Data collection

In addition to the tracking we just talked about, which is usually done in real time, many other companies on the Internet collect our browsing data, along with our IP or MAC address of our router, and share or sell this data to other corporations dedicated to marketing or advertising.

This problem now also extends to mobile devices, which have many additional features and functions that can be used to tack and identify us, such as GPS, motion sensors, or phone rotation. And just like that, services such as Google Maps can store a history of all our locations, which can be useful if you have had a crazy Friday night or you do not remember where you parked your car, but it opens the door to many possible abuses by other applications. This problem is compounded by the Android permissions model, which has significant design flaws, causing many apps to request unnecessary permissions to run (does a flashlight application really need access to GPS?).

In any case it is true that this problem is difficult to solve completely: some researchers have been able to determine with a high degree of precision which web pages a user was visiting by analyzing the tiny changes in ambient lighting collected with the ambient light sensor of a cell phone \[1\].

**Your coffee maker connected to the Internet**

And this leads us to the next already coming big threat to our privacy: the Internet of Things - IoT. This term simply means that the new Internet will be comprised not only by computers and cell phones, but by all types of physical devices: televisions, refrigerators, thermostats, lights, coffee makers or speakers, to name just a few of the most popular uses. The list of other devices that are connected is, however, literally endless, with more or less 'usefulness': beds, salt dispensers, hairbrushes, wastebaskets or, our favorite, toilets (!).

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/inodoro.jpg)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/inodoro.jpg)

**Figure 2:** Lixil brand connected toilet. We did not want to further research its functions.

Other uses of the Internet of Things are, of course, much more commendable, such as medical devices or bracelets or fitness trackers. However, a common problem in the industry is that the manufacturers of these devices are often not specialists in cybersecurity, which leads to catastrophic problems.

And the proof is in the pudding: connected cars, which are essentially already computers with wheels and an engine.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/wired.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/wired.png)

**Figure 3:** Two attackers take control of a moving vehicle, being able to control all its key functions.

_Social networks_

An open Facebook profile is possibly a stalker\'s dream, with all sorts of personal details at his/her disposal, from the current city of residence to phone numbers and pictures. On Twitter, many users regularly post pictures with their location tagged, even when they are on vacation, to the delight of any cunning thief, who will immediately know that you are not at home.

Although in the past few years large social networks have made efforts to strengthen and make privacy settings more understandable and accessible, there is still the problem of your Facebook friends or Instagram followers, with fewer privacy settings, tagging you in some photo, thus indirectly exposing information regarding your personal activities or location again.

But before you rip your router off the wall and delete your Netflix account, there are techniques and approaches you can use to minimize all of these and others risks which we will discuss in the next few topics. That is what we are here for... 😉

**And who does all this?**

And, of course, then there are the hackers. A term with many meanings, not all of them bad. As a matter of fact, originally a hacker was a curious person who simply wanted to research the details of systems and how they work internally. A hacker\'s intent was not, therefore, to steal information or make money with it.

However, it is true that in the early 2000s, hackers became 'professional', motivated in part by the ease with which certain scams and attacks could be carried out, and by the appearance of traditional mafias, who saw the Internet as a new playing field for their criminal activities. Nowadays, the media and popular opinion tend to identify a hacker as someone less benevolent, who commits criminal acts on the Web. For these people the term cybercriminal is perhaps more appropriate, also known as 'black hats', crackers or simply attackers.

Of course, the main objective of a cybercriminal is usually to make money. And to do this they use increasingly sophisticated attacks, which can be grouped into the following general categories:

- Attacks on **people**: those targeting people with the purpose or impersonating them. Targets are countless, ranging from mere notoriety to the desire to do harm out of revenge or the intention of a subsequent blackmail. For example, the theft of a celebrity Instagram account can be very lucrative, or they can use our digital identity to buy physical goods. Sometimes these attacks specifically target certain individuals (such as the CEO attack), who have access to large sums of money or data of special value.
    
- Attacks on **data**: in this case, the attackers are not really concerned with specific individuals but their data. Typically a phishing attack (which we will study in depth later) aims to steal bank credentials without caring about the identity of the victims. In the same manner, the major threat of ransomware is not usually concerned with reaching specific targets either (although recently we have seen an increase in cases targeting hospitals or companies, given how lucrative these targets can be).
    
- Attacks on **systems**: finally, this type of attack is usually automated and seeks to compromise computers, in order to use them in other attacks and thus mask their activities.

In the above-mentioned classification, the first two types of attacks usually require the active participation of the victim, and are also known as **social engineering attacks**. This 'cool' term is just an expression used to indicate that the modus operandi of the attack consists on tricking people, often without requiring any special computer tool. For example, one of the most famous hackers in history, Kevin Mitnick, of who we will talk about later, obtained the source code of one of the first NEC cell phones with a few simple phone calls and a lot of nerve...

We think it is important to make a brief historical review of its origins in this computer security introductory topic. We will get to know the so called great hackers of history, what attacks they carried out and how they raised the awareness of the entire IT community, drawing attention to existing problems and triggering the first massive security measures.

In this historical overview, we will also take a look at how attacks have become more professional as mafias and even governments have come into play, leading to an unprecedented rise in cyberterrorism and cyberespionage.

# 2 Computer security: the beginning

The need for security in the computer field became evident from the very beginning. It is considered that one of the first computers in history was developed during World War II, and used by Alan Turing and his team of mathematicians to break the secret German codes.

Already in this early scenario, the need to limit and protect the access to facilities arose (yes, facilities, the computer in question was actually a set of mechanical machines occupying several rooms). Several levels of security were implemented, including physical barriers, keys, and facial recognition performed by military personnel.

We therefore see that the real origins of computer security are in **physical measures** established to limit access to the computers themselves. That situation is actually not very different from the ones today, as physical security is a very important branch of _digital cybersecurity_, and is absolutely essential in medium and high security facilities. For example, when using a PIN or fingerprint reader on your phone, you are also using a physical security measure.

## 2.1 The 80s and 90s: great hackers of history

During the 80s and 90s, there was a whole explosion of hackers due to this inherent lack of security in the design of the Internet and the first communications protocols. In the beginning, the hackers were restless minds looking for knowledge, who attacked all kinds of systems, with better or worse intentions.

It is interesting to mention a few of them here, as their actions in many cases were what triggered this type of network security to start being taken seriously.

### 2.1.1John Draper - Captain Crunch

After contacting a blind friend in 1969, Draper found out that by plugging one of the holes in a whistle distributed as part of a cereal brand promotion called Cap\'n Crunch, it produced a pure tone with a frequency of 2600 Hz, just like the one used by American operator AT&T to signal the end of the call. After that, if one of the ends was still connected, it entered 'operator' mode, which, among other things, it allowed establishing parameters of the telephone system and, of course, to make free calls.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/draper.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/draper.png)

**Figure 4:** John Draper

With what he learned, Draper built the first _blue box_ in history, an electronic device capable of reproducing the tones used by the phone company and, thus, making free long-distance phone calls. This was a highly coveted device at a time in which these calls were very expensive and, above all, access to the Internet was via telephone using a _modem_.

Of course, as soon as the telephone company noticed this flaw in its system it corrected it by doing what it should have done in the first place: using different circuits for voice and signals (what is known as **out-of-band signaling**). Subsequently, the replacement of analog technology with digital technology eliminated the possibility of interfering with the connection system.

In any case, the famous Cap\'n Crunch whistle is still very valuable, as a collector\'s item. The story of what many consider to be the first hacker in history also gave rise to the name of the most famous hacker magazine in history, '**The 2600 Magazine**', which is still published today.

### 2.1.2 Kevin Poulsen - Dark Dante

next one of our characters, whose 'war' nickname was _Dark Dante_, is Kevin Lee Poulsen, born in 1965, and was the first hacker to be formally charged with cyberespionage in the United States.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/poulsen.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/poulsen.png)

**Figure 5:** Dark Dante

Although his adventures began at the young age of 17, his most famous episode took place on June 1, 1990, when he was already wanted by the FBI. Poulsen took control of the telephone switchboard of a radio contest to ensure that he was the 102nd caller, and thus won the juicy prize of a Porsche 944. Not happy with that, he used the same technique to win a trip to Hawaii. 'Curiously' phones always malfunctioned when Poulsen was around because, on another occasion, when his image was about to be broadcast on the famous American NBC television program _Unsolved Mysteries_, their switchboard stopped working.

Poulsen was finally arrested in February 1995, accused of seven crimes of cyberespionage and sentenced to 51 months in prison, which was an exemplary sentence at the time.

Like so many other hackers with an obscure past, Poulsen reinvented himself when he got out of prison. For example, he worked at Sun Microsystems as a network administrator and was part of the team of the security portal Securityfocus. In addition, in October 2006, Poulsen used his skills and carried out research on pedophiles hidden in the former social network, MySpace. His work helped identifying 744 alleged perpetrators, and led to the arrest of one of them.

### 2.1.3 The Morris Worm and the first worldwide internet incident

On November 2, 1988, what is consideredthe first worm in history was observed, and ended up affecting more than 6000 machines (which made up 10% of the Internet at the time).

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/morris.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/morris.png)

**Figure 6:** Robert Morris

The person responsible was Robert Morris, a young man who wrote a program that exploited a series of vulnerabilities in UNIX systems and was capable of transmitting itself from one system to another at great speed. In a totally unprotected and 'virgin' Internet regarding this type of attack, in a few hours thousands of computers had their CPUs at 100%, becoming practically useless. This incident was particularly important in the history of Internet security, as it led to the birth of the first incident management team, CERT (_Computer Emergency Response Team)_.

For this episode Morris, whose father was curiously one of the initial developers of UNIX, and who in 1986 went on to work for the NSA, was sentenced to 3 years of lesser sentence, 400 hours of community service and the costs of the trial (\$10,050). He is currently a professor at the Massachusetts Institute of Technology, one of the most prestigious technical universities in the world.

### 2.1.4 Kevin Mitnick

But, without a doubt, the most famous hacker in history is still Kevin Mitnick (who may not have been the best, but he was the most media-friendly). Known as 'The Condor', Mitnick was especially skilled at using the so-called _social engineering_. In essence, this technique is nothing more than taking advantage of the weakest link in the security of any computer system: people.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/mitnick.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/mitnick.png)

**Figure 7:** Kevin Mitnick

For example, Mitnick was able, using only a coveralls and a lot of bravado, to show up at a cell phone company office and get his hands on some confidential manuals about their operation, which allowed him to generate a multitude of attacks on them.

Mitnick was considered the most wanted “hacker' in the world and his photo was placed on the list of criminals wanted by the FBI. He was finally arrested in 1995, after a movie like chase, thanks to the collaboration of Tsutomu Shimomura, current member of the San Diego Supercomputer Center, who had also suffered Mitnick\'s attacks. The whole story is really interesting; you can't miss it (you will find the details in the section \'Mandatory reading...\').

After serving his sentence, Mitnick was banned from accessing computers, cell phones or any other electronic equipment for several years. He eventually became a respected security professional, founded his own company and currently travels the world giving conferences and seminars.

# 3 The new millennium and the professionalization of hacking

The history of hacking continued to focus on brilliant and highly skilled individuals until approximately the year 2000. With it began a process of attackers' professionalization, due, among other factors, to the irruption of traditional mafias into the digital world. These mafias quickly understood that the Internet was the perfect scenario to launder the money they made from their 'traditional' criminal activities (arms trafficking, human trafficking, drugs trafficking, etc.), to hide their trail or, why not, to 'expand' their business with digital versions of the scams and frauds that have been taking place outside the Net for years.

Phishing, Nigerian letters, fake job offers, and many other scams are new additions to old 'analog' scams. Beyond these low-quality, low-skilled scams, there has been a clear trend in recent years towards the professionalization of attackers and the entire criminal infrastructure surrounding them. The crown jewel of this new era is undoubtedly, _malware_.

We will be studying the concept of _malware_ in depth later in this chapter, but so you have an idea of how this phenomenon has grown in recent years, it is enough to say that since 2003 it is estimated that the number of new malware specimens has doubled every year, reaching 350,000 every day in 2020. Although it is true that some of these are mere variations of others, these numbers mean that almost 250 new threats are created every minute (!) worldwide. As expected, the majority of this malware focuses on the theft of credentials, whether they are for banking or authentication purposes, in order to steal potentially valuable information.

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/malware_evolution.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/malware_evolution.png)

**Figure 8:** Evolution of the total number of malware specimens over the last decade (in thousands). Source: AV-TEST GmbH, www.av-test.org

But if the growth of malware on PC platforms (especially on Windows operating systems) has been spectacular, the figures for mobile devices are simply staggering. Since the launch of the first iPhone in 2007 and the first Android platform in 2008, annual growth has exceeded 3000% (yes that is the correct figure).

[![](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/mobile_malware.png)](https://hackrocks.com/media/static/lessons/L-CYBER-1/imgs/mobile_malware.png)

**Figure 9:** Evolution of the number of users attacked by malware for mobile platforms in the last two years. Source: Mobile malware evolution 2019, Kaspersky

Another important fact is that Android is, by far, the most infected mobile platform, accounting for 99% of the threats. The reason for this is controversial among detractors and fans of this platform, but the most likely cause is not so much related to the level of security of each platform, but simply because of the larger base of Android users compared to Apple.

##  3.1 The new cold war: cyberwar and cyberespionage

As we have already mentioned, along with the professionalization of cybercrime, other actors have also appeared on the scene with many human, technical and economic means, and intentions that are just as disturbing in some cases: governments.

Indeed, governments around the world have begun to be aware that World War III, if it is ever fought, will not be fought with conventional weapons but with cyberweapons, with computers and through the Internet. For this reason, and because the best defense is a good attack, the big superpowers, especially the USA and China, have created their own teams of hackers and security specialists.

One of the most remarkable examples is, of course, China. It is well known that the Chinese government has a secret team of elite hackers, charged with infiltrating as many targets as possible, especially Americans.

This group, known as APT1 (the acronym APT refers to the English expression 'Advanced Persistent Threat'), came to light in 2010 thanks to the connection of hundreds of initially isolated incidents worldwide. After an investigation that took several years, it became clear that there was a highly organized, well-funded and well-connected group of Chinese _hackers_ behind these attacks. The suspicions that this group was not only supported by the Chinese government, but that it was the government that set it up, were soon confirmed.

Very few details are known about the structure of the group: its code name, 'Unit 61398 of the Chinese Liberation Army,' and its base of operations is probably located in Shanghai. It is known that over there, China Telecom provided the unit with exclusive fiber optic communications in the name of national interest.

This group has stolen hundreds of terabytes of data from over 140 organizations worldwide (mostly English-speaking), and has demonstrated the ability to simultaneously attack dozens of targets, suggesting that it must be a large group regarding its human resources (believed to employ hundreds, perhaps thousands of people). It is also known that the selection process is extremely rigorous, being one of the conditions _sine qua non_ that the candidates are to be practically bilingual in English.

The objectives of the group are very varied, but in essence it is about obtaining as much information as possible regarding companies, industries and other governments to help the Chinese intelligence service. It is particularly interesting to point out their interest in satellite and communications networks, as it should not be forgotten that this is a military group, and one of their main objectives is to be prepared for a cyberwar situation.

As for their methods and tools, we are once again faced with secrecy. It is known, however, that they have a multitude of zero-day _exploits for all types of software, including web browsers and servers, operating systems and office software._ An exploit is of the zero-day type when it is not yet known to the public (mainly system administrators), but is being used by attackers. This condition is particularly dangerous, as it is not known by companies, which cannot generate patches to solve this vulnerability. In fact, many security companies pay thousands of dollars for unknown vulnerabilities, so they can add them to their databases and exclusively own their knowledge.

One would think that an elite group like this would use highly sophisticated techniques for their attacks. This is partly true, of course, as they exploit vulnerabilities that have not been made public in order to compromise their objectives. But on many occasions they use simple methods to break the weakest part of the security chain: people.

In one example of a real attack, known as phishing, and which mechanics we will analyze in the next topic, this group sent E-mails to their target, with malicious attachments or links to files containing malware. Surprisingly, this target was none other than the cybersecurity company that was carrying out research on them, called Mandiant. In order to ensure that it was taken seriously, the attackers studied the name of the recipient, and tried to find a '**Subject:**' of the message that made sense to them:

```
Date: Wed, 18 Apr 2012 06:31:41 -0700From: Kevin Mandia <%[email protected]>\>Subject: Internal Discussion on the Press ReleaseHello,Shall we schedule a time to meet next week?We need to finalize the press release.Details click here.Kevin Mandia
```

At first glance, the mail seemed to have been sent by the company\'s CEO, Kevin Mandia. However, if you look closely, the E-mail address is "[[email protected]](https://hackrocks.com/cdn-cgi/l/email-protection#bfd4dac9d6d191d2ded1dbd6deffcdd0dcd4dacbd2ded6d391dcd0d2)", which belongs to a free mail service and is not the company\'s corporate account. It is easy not to notice such a detail.

The attachment, also disguised as a PDF file when it was actually a ZIP file, contained an executable that would have been silently installed on the machine if someone had opened it.