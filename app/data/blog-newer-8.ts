// Round 42: blog posts whose bodies were built from fresh live HTML
// (madebyshape.co.uk/web-design-blog/<slug>/). These 4 were the
// fifth-order related targets of the round-41 articles — building
// them restores the FULL live related lists on the 3 round-41
// articles (tom-pickering-why-i-love-working-at-madebyshape,
// the-importance-of-healthy-eating-at-work and
// the-evolution-of-web-pages). Text content only.
export type BlogBlock = { tag: string; text: string };
export const BLOG_NEWER_8: Record<
  string,
  { title: string; updated: string; author: string; blocks: BlogBlock[] }
> = {
  "benefits-of-having-an-office-dog": {
    "title": "Benefits of having an office dog",
    "updated": "",
    "author": "Jo Edwards",
    "blocks": [
      {
        "tag": "h1",
        "text": "Benefits of having an office dog"
      },
      {
        "tag": "p",
        "text": "Not only are dogs great companions at home but more people are bringing their dogs to work and this creates great benefits to the workplace. Office dogs help reduce employee stress, boost office morale, promote productivity, help improve communication, encourage a healthier lifestyle, improve employee retention and workplace can appear more attractive to prospective employees."
      },
      {
        "tag": "p",
        "text": "According to research from VetHelpDirect, 90% of UK pet owners say owning a pet makes them happy and 88% feel pet ownership improves their overall quality of life. As we all know work can be stressful at times, especially when you have a tight deadline. Having a dog in the office creates a calmer and friendlier atmosphere. Health Magazine reveals the science behind our stress-busting friends: ‘Petting a dog for just 15 minutes releases the feel-good hormones serotonin, prolactin, and oxytocin, and lowers the stress hormone cortisol’. Dogs also create a comfortable work environment that helps to counterbalance any employee retention. They also give unconditional love and affection and this can boost office morale. So if you're feeling stressed or sad, just a quick pat or cuddle with the office dog can ease these burdens."
      },
      {
        "tag": "p",
        "text": "Having an office dog can be distracting and time consuming. A lot of the time they want lots of attention and cuddles, need walks for potty breaks and they may get up to mischief by going in bins or chewing furniture, but if you have a good puppy that sleeps and behaves then the benefits outweigh the negatives. Shockingly, only 62% of workers are engaged at work but Entrepreneur Magazine says you can help increase productivity by going pet-friendly! It allows employees to take small breaks which helps recharge and refresh their mind. A happier less stressed workplace, is a productive workplace."
      },
      {
        "tag": "p",
        "text": "Dogs need to be taken outside regularly which can be annoying at times but it can make you more energised and healthier. An office dog can also improve communication within the workplace and our visiting clients. They can help people relax, feel more upbeat and they create an easy way to initially interact with someone if they find it difficult to introduce themselves. Some clients though are scared of dogs. In this scenario we would keep the dog separate and only introduce the dog if the client is comfortable. Overall, here at MadeByShape we are a dog friendly office and we welcome and encourage our clients to bring in their dogs. So don’t be shy and bring yours along too!"
      },
      {
        "tag": "p",
        "text": "Research commissioned by Nestlé Purina shows that 42% of those aged 18-34 across the UK would like a dog-friendly workplace; 11% more than the national average. Two-fifths (39%) feel it would boost workplace morale while 15% say dogs in the office would make them feel that their company cares about their happiness."
      },
      {
        "tag": "p",
        "text": "I bring my dog Pebble into work time to time. She can be very hyper first thing coming into the office but once she says hi to everyone then she settles on the sofa or my lap and sleeps all day. I enjoy her company and it's better than her staying home alone or paying for her to stay at a doggy daycare. Overall I am happy and lucky to work in a dog-friendly office."
      },
      {
        "tag": "p",
        "text": "Bring your dog into work! #BringYourDogToWorkDay"
      }
    ]
  },
  "cool-web-design-references": {
    "title": "Cool Web Design References",
    "updated": "",
    "author": "Mike Ashurst",
    "blocks": [
      {
        "tag": "h1",
        "text": "Cool Web Design References"
      },
      {
        "tag": "p",
        "text": "Whenever I start a new project, or have spare time between projects, I like to search for some cool references to give me inspiration for whatever my next project will be. From searching for cool button styles, and font pairings to Looking for basic colour combinations.. I love to spend some time searching some of the popular showcase and work sites."
      },
      {
        "tag": "p",
        "text": "The main ones are Awwwards, SiteInspire, Web Creme and Behance.. These sites showcase fully build websites and designs, I also like to search for smaller details on websites like Dribbble, PatternTap from Zurb and httpster (athough some of these are getting a little dated now)"
      },
      {
        "tag": "p",
        "text": "Here are some of the newest and coolest references and design ideas I have found over the last few weeks.."
      },
      {
        "tag": "h2",
        "text": "Navigation"
      },
      {
        "tag": "p",
        "text": "The Navigation is one of the most important UI elements in any website design, it can help with SEO, userbility and functionality.. There is a fine balance between a nicely designed, functional nav and an over crowded, busy, over the top design."
      },
      {
        "tag": "p",
        "text": "I love the whole in your face navigation on this website.. I don’t quite understand why but it’s a pretty gutsy move, one which I don’t think our clients at Shape would sign off.. Although saying that, I do think it looks sweet!"
      },
      {
        "tag": "p",
        "text": "http://penandquill.net/"
      },
      {
        "tag": "p",
        "text": "This one is a very unique, brave navigation choice. Which has been designed to look like bookmarks in a filing system.. I like the bright colours and how it's been built as a kind of 1 page design as each navigation tab appears above the other when clicked."
      },
      {
        "tag": "p",
        "text": "https://flutter.productions/"
      },
      {
        "tag": "p",
        "text": "A nice minimal hamburger navigation, which pops down from the top once clicked. Sometimes it's the simple solutions which work the best."
      },
      {
        "tag": "p",
        "text": "https://webflow.redis.agency/"
      },
      {
        "tag": "p",
        "text": "This one is another quite minimal navigation, but again it works. This one has been designed so that all the elements are equally spaced using the full width of the canvas."
      },
      {
        "tag": "p",
        "text": "https://halo.shakuro.com/"
      },
      {
        "tag": "p",
        "text": "I do love a good side navigation (Although unfortunatelyy the design has changed recently) I used a side navigation for Bloomsbury Music late last year and the client loved it."
      },
      {
        "tag": "p",
        "text": "http://www.triplagent.com/"
      },
      {
        "tag": "p",
        "text": "This website doesn't seem to need an obvious navigation.. they have gone away with the hamburger, The homepage does not have any scroll and all of the useful links are there. This works well, and would be great for SEO! I do like the over sized menu when clicked also!"
      },
      {
        "tag": "p",
        "text": "http://www.surfhousebarcelona.com/"
      },
      {
        "tag": "p",
        "text": "I like how the hero image of this site is stripped back with the logo in the centre.. the navigation can be seen once the user scrolls. Who says the menu needs to be in the top?"
      },
      {
        "tag": "p",
        "text": "http://www.lamoradadelosandes.com/"
      },
      {
        "tag": "p",
        "text": "It seems I don’t come across nice side navigations when searching for references then two come at once.. another example of a clean fixed side navigation. I do love the scroll reveal on the slideshow also."
      },
      {
        "tag": "p",
        "text": "http://flipp.ca/"
      },
      {
        "tag": "p",
        "text": "I come across this design a while back when Tom featured t in his Sites of the month.. The navigation could be a little more obvious but I like how its unique. The slideshow glitch is pretty awesome too!"
      },
      {
        "tag": "h2",
        "text": "Hero header"
      },
      {
        "tag": "p",
        "text": "Alongside the navigation, The Hero header (or slideshow) has got to go in as one of the most important elements in any homepage website design. You want the user to know exactly what you do as soon as they land on your website.. Not only that, the Hero Header can hold offers, news and other things to help encourage the user to click through from the homepage."
      },
      {
        "tag": "p",
        "text": "This website has some pretty cool product photography, with the bottles cut out and the text behind it.. Check out the slideshow animation, although it’s nothing out of this world something about it just works and it gives this site class."
      },
      {
        "tag": "p",
        "text": "With the use of an aniimated background and large 3d products which animate based on the mouse location, this one is next level when it comes to impact and user experience."
      },
      {
        "tag": "p",
        "text": "https://experience.drdabber.com/"
      },
      {
        "tag": "p",
        "text": "A purely typography based hero header, with a strong colour palette with some of the lines having an image masked inside them. Absolutely love it"
      },
      {
        "tag": "p",
        "text": "https://nyctim.es/#masthead"
      },
      {
        "tag": "p",
        "text": "I like the variety of photography, colours and styles used in this simple slideshow.. The nav combines links with the hamburger menu which allows it to stay simple, There is nothing worse than a navigation with a million links all crammed together. (Rant Over)"
      },
      {
        "tag": "p",
        "text": "https://www.behance.net/gallery/41752347/AgXXI-Website"
      },
      {
        "tag": "p",
        "text": "A product based website, which is selling some retro 3d device illustrations to be used on Figma and Blender. The hero header features 2 oversized products from their collection with some retro type behind them."
      },
      {
        "tag": "p",
        "text": "https://retro.wannathis.one/"
      },
      {
        "tag": "p",
        "text": "Yet again, another example of simple, clean navigation.. Paired with some quality photography I think it works really well."
      },
      {
        "tag": "p",
        "text": "https://www.behance.net/gallery/42153005/Clearly"
      },
      {
        "tag": "p",
        "text": "I must admit, I do have a tendency to have an addiction for large slideshows with huge lifestyle photography… if anything can sum up the last few years in web design it would be that very feature. Although I have started to look for different ways of portraying the clients message via alternative methods I can’t help but love this one!"
      },
      {
        "tag": "p",
        "text": "https://www.behance.net/gallery/41393165/NIKE-440"
      },
      {
        "tag": "p",
        "text": "This is a design I have had a font liking of for some time now, I used it for the font references for Caring Alternatives which turned out sweet.. The main hook for me is the italic font, it just works.. We have done it for a while now on Shape’s website in our tweets and testimonials.."
      },
      {
        "tag": "p",
        "text": "http://grainandmortar.com/"
      },
      {
        "tag": "h2",
        "text": "Colours"
      },
      {
        "tag": "p",
        "text": "One of the most important things in a website design is the colour scheme, you could have the best design in the world and ruin it with a poor choice of colours and tones.. here are a few of the websites I tend to use to find good colour pallettes."
      },
      {
        "tag": "p",
        "text": "https://coolors.co/"
      },
      {
        "tag": "p",
        "text": "https://color.adobe.com"
      },
      {
        "tag": "p",
        "text": "http://www.colourlovers.com/"
      },
      {
        "tag": "p",
        "text": "http://www.colorhunt.co/"
      },
      {
        "tag": "p",
        "text": "https://color.hailpixel.com/"
      },
      {
        "tag": "h2",
        "text": "Footer Designs"
      },
      {
        "tag": "p",
        "text": "For me one of the most satisfying parts to a design is the footer.. its sort of like the cherry on top of the cake, it can give your design that finishing touch and its good to utilise the footer for useful links you don’t require in the navigation."
      },
      {
        "tag": "p",
        "text": "This footer from Tens Sunglasses is simple, but very nice. its clean, simple but holds lots of information.. I love the black."
      },
      {
        "tag": "p",
        "text": "https://www.tenslife.com/"
      },
      {
        "tag": "p",
        "text": "Love the oversized links and the strong use of their brand colour for the background of this footer."
      },
      {
        "tag": "p",
        "text": "https://experience.drdabber.com"
      },
      {
        "tag": "p",
        "text": "I like the use of a map in this footer, it's both visually pleasing whilst being useful for the user who would like to visit the store."
      },
      {
        "tag": "p",
        "text": "https://antoinelours.com/"
      },
      {
        "tag": "p",
        "text": "There are a few different directions I like to take the footer design and information in my designs.. for ecommerce designs it is usually good practice to put all of the shop pages, text pages, links, sitemaps and social / mailing information in, but another way is to utilise the space by having the company logo, description and only the links not featured in the nav, this gives a much cleaner, simple outcome.. which is good for SEO, I love how the smaller font size allows for both of those ideas to be put together in such a clean way."
      },
      {
        "tag": "p",
        "text": "This footer works due to its simplicity, the business is food related and they sell fresh cakes daily, so it is much more important to have contact details, social and location in this footer.. I like how it sort of merges with the rest of the design, its sort of part of the main page."
      },
      {
        "tag": "p",
        "text": "http://www.kittiescakes.com/"
      },
      {
        "tag": "p",
        "text": "Those of you who know me, know I am partial to a good radient.. it’s my weak point when it comes to designing for newer companies.. I try to put gradients in most of my sites. It’s unfortunate that this website has changed it’s design since I took the screenshot."
      },
      {
        "tag": "p",
        "text": "http://designertrek.com/"
      },
      {
        "tag": "p",
        "text": "I like the use of photography in this design.."
      },
      {
        "tag": "p",
        "text": "http://skargaarden.com/"
      },
      {
        "tag": "h2",
        "text": "Conclusion"
      },
      {
        "tag": "p",
        "text": "I hope you liked these designs as much as I did.. I think it is always important to continually look at what is out there to keep up to date with popular trends.. I love looking for references before starting a big project, it helps to get my creative juices going and helps turn on my creative side. I am continually looking for different ways of showcasing a clients website, be it commerce or just a simple blog, a somewhat boring topic can always be turned into some pretty sweet designs."
      }
    ]
  },
  "my-first-day-as-a-web-developer-at-madebyshape": {
    "title": "My first day as a Web Developer at MadeByShape",
    "updated": "",
    "author": "Jo Edwards",
    "blocks": [
      {
        "tag": "h1",
        "text": "My first day as a Web Developer at MadeByShape"
      },
      {
        "tag": "p",
        "text": "My first day at MadeByShape was amazing and so different from anywhere else. Being new I expected to do small development work like amending existing websites, or being given tasks like making drinks or going out doing errands. But at MadeByShape my very first day I was given a brand new site to develop by myself. This may have seemed a bit daunting but I was able to learn so much and both Jay and Tom were there to help me if I ever got stuck."
      },
      {
        "tag": "p",
        "text": "When developing any site, MadeByShape use a content management system called Craft CMS which allows you to upload content easily and effectively with built-in features. At my previous job I only had access to their self built management system which always needed updating and was never easy to use. Using Craft CMS was so much easier and was quick to learn. I used it to create sections also known as 'fields' to upload content like images and text easily. Then I'd style the content using twig templates and tailwind CSS with its own custom styles. I picked these up really quickly and it made developing the site quicker and more consistent."
      },
      {
        "tag": "p",
        "text": "I have now been working at MadeByShape for 3 months and have developed 4 websites during that time. They've ranged from simple service sites to more complicated event sites. I've also been shown how to setup new sites and how to make them live which I've never done before. I'm now very comfortable and familiar with the Craft CMS framework and Tailwind. I have also dabbled with jQuery which has been a new learning curve for me, something I definitely want to get better at."
      },
      {
        "tag": "p",
        "text": "In my previous job I found it hard being a young female developer, being given tasks that didn't stretch my ability or not being taken seriously. It is the complete opposite at MadeByShape. Not once have I felt unwanted and the work given is always challenging but fun. My next challenge for the future is to create an eCommerce site."
      },
      {
        "tag": "p",
        "text": "I couldn't be happier working here. I have great teammates/teachers who have helped me with any challenges and have been very patient with me. I've never had a bad day here and I look forward to seeing what I do in the next 3 months."
      }
    ]
  },
  "new-shape-website": {
    "title": "New Shape Website",
    "updated": "",
    "author": "Andy Golpys",
    "blocks": [
      {
        "tag": "h1",
        "text": "New Shape Website"
      },
      {
        "tag": "p",
        "text": "New Shape Website"
      },
      {
        "tag": "p",
        "text": "We are proud to present to you our brand spanking new website. Over the past few months we have been working hard on developing Shape, taking the company to another level with a new business model, plan and image. We have many competitors in this industry, so our main goal of the new site was to set us apart from everybody else - by showcasing not only our expertise but to display our love for design, and the personalities in the studio. We are generally known for the work we do online, specifically websites - but we wanted to make it clear on our new site that we also offer graphic design and photography services."
      },
      {
        "tag": "p",
        "text": "The new site hosts lots of new features including the project planner - so that clients can easily receive an accurate quote within 24 hours for new projects."
      },
      {
        "tag": "p",
        "text": "Popular areas of our old site have also been re-vamped, for example; Our new method page has been built using parallax javascript and the backstage area has been updated so that users can view daily actiivity within the studio."
      },
      {
        "tag": "p",
        "text": "The new site has been built in HTML5 and CSS3 using Media Queries to make it responsive for mobiles such as iPhone and Android."
      },
      {
        "tag": "p",
        "text": "From research and feedback, our new site now gives the end user a connection to our designers through the bespoke character illustrations, web statistics, results and updated testimonials. We hope you enjoy our new website, the work we produce and if so - get in touch, we'd love to hear from you."
      }
    ]
  },
};
