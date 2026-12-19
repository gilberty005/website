import React from 'react';
import { Link } from 'react-router-dom';
import { notePath } from '../../../config/notebook';
import { Bids, ShoppingTurns } from '../../research/Results';
import { Auction, Figure, Handles, PodcastReview } from './NoteFigures';

export function Seq() {
  return (
    <>
      <p>
        I think I'm much better at telling someone what's wrong with a piece of code
        than I am at specifying exactly what I want the first time around. If I'm
        going to spend an afternoon working with a coding assistant, I'd like to
        know how much good all my corrections will do.
      </p>
      <p>
        The usual way to give a model several chances on a coding problem is to
        start a fresh conversation each time. If any answer passes the tests,
        the model gets credit. That's a useful thing to measure if I can run
        the tests cheaply and keep whichever answer works. But if I'm
        the one writing the feedback, I'd like to know whether I could've
        saved myself the trouble by pressing retry.
      </p>
      <p>
        That's why we built Seq@K. We keep the conversation going and tell the
        model something about each failed attempt. We can then ask how much it
        gains from revising its work and compare that with the gain from
        starting over just as many times. It turns out that knowing which
        models benefit most from retries tells us
        {' '}<a href="https://arxiv.org/pdf/2610.37859#page=8">very little</a> about
        which ones benefit most from revision.
      </p>

      <h2>A typo in our own question</h2>
      <p>
        I built the infrastructure to run these experiments and ended up reading
        hundreds of answers. My favorite example is a problem where I think we
        owe the model a little sympathy. The prompt asked for a function that
        checked several bank accounts but gave the name for the single account
        version twice. The test called <code>any_account_below_zero</code>.
        There was no way to know that name from the prompt.
      </p>
      <p>
        Once we showed the model the failing test, the problem became almost
        trivial. Sonnet renamed the function and passed. Qwen3 Coder Flash
        eventually <a href="https://arxiv.org/pdf/2610.37859#page=20">pointed out the typo</a>,
        explained what had happened, and submitted code with the old name.
        If I'd stopped reading at the explanation, I'd have been convinced
        it understood exactly what to do.
      </p>
      <p>
        More often the model did make the correction. What I hadn't appreciated
        was how much of my job as a reviewer would be checking the parts I'd
        already approved. Here's one model revising a review of a podcast.
      </p>

      <PodcastReview />

      <p>
        Look at the last two drafts. In the last one the model finally caught
        a generalization about a group of people. It also started suggesting
        rewrites for material it had correctly referred to a human reviewer
        the previous time. Both drafts got the same score.
      </p>
      <p>
        I'd like a coding assistant to keep a running set of tests for things
        we've already agreed on. For writing, I wonder how far we'd get by
        keeping a list of decisions in the reviewer's own words and checking
        each revision against it. In <a href="https://arxiv.org/pdf/2610.37859#page=11">one
        of our experiments</a>, critics with access to the grading rubric helped
        models fix roughly twice as many missed requirements. In practice I
        rarely have a rubric ready when I start. By the end of the conversation
        I've often written quite a bit of one.
      </p>
    </>
  );
}

export function Bela() {
  return (
    <>
      <p>
        If I bought a desk organizer from you yesterday, how much better
        should you be at selling me a pair of shoes today?
      </p>
      <p>
        I like this question because I can make a pretty good case for
        "no better at all." You know I prefer trays to upright folders.
        Good luck picking my shoes with that. But suppose I spent most of
        yesterday asking where the wood came from, and then paid extra
        for a sustainably made organizer. I think you'd have a pretty good
        idea of what to ask me about the shoes.
      </p>
      <p>
        I built BELA to study how an assistant learns to ask better
        questions. It's easy to give a model the
        transcript of yesterday's conversation. Somehow it still has to
        decide which parts should change what it does today.
      </p>

      <h2>Why I chose shopping</h2>
      <p>
        If I gave the assistant the same task twice, it could repeat
        yesterday's answer. If I gave it an unrelated customer every time,
        I couldn't be sure there was anything useful to remember. Shopping
        gave me a way to vary those two things separately.
      </p>
      <p>
        In one version of BELA, we kept bringing back the same simulated
        customer to shop in different product categories. We knew the
        customer's preferences and scored the products in advance. The
        assistant had to work those preferences out through conversation.
        Here's an example from the paper of the kind of progress I had in mind.
      </p>
      <Figure caption={<>I shortened these exchanges from <a href="https://arxiv.org/pdf/2511.22130#page=8">BELA, figure 5</a>. This illustrates what we hoped a model would learn.</>}>
        <dl className="visits">
          <div><dt>Outdoor lights</dt><dd>The shopper prefers solar power and explains that sustainability matters to them.</dd></div>
          <div><dt>Later visit</dt><dd>The assistant asks whether the shopper would spend more for a sustainable product.</dd></div>
          <div><dt>Shoes</dt><dd>The assistant asks about natural materials such as leather or canvas.</dd></div>
        </dl>
      </Figure>
      <p>
        The assistants got better at recommending products as each conversation
        went on. When the customer came back, we saw
        {' '}<a href="https://arxiv.org/pdf/2511.22130#page=7">no consistent improvement</a>.
        My first worry was that I'd designed a benchmark where my answer
        about the shoes should've been "no better at all."
      </p>
      <p>
        So we gave ourselves a hand in what the assistant remembered. After
        each visit, we read several conversations and picked one with useful
        questions to pass along. With those
        {' '}<a href="https://arxiv.org/pdf/2511.22130#page=9">handpicked histories</a>,
        GPT-5.4 made better recommendations while asking fewer questions.
        We'd shown that earlier conversations could help. We'd also taken
        on a good deal of the judgment I wanted the assistant to exercise.
      </p>
      <p>
        There's a tension here I still find interesting. Asking how many
        folders I keep on my desk might be the best way to sell me an
        organizer. Asking why I'd pay more for one might teach you something
        useful for months. How much of my time today should an assistant
        spend trying to make itself more useful to me later?
      </p>
    </>
  );
}

export function Shopping() {
  return (
    <>
      <p>
        I left <Link to={notePath('bela')}>BELA</Link> wondering how many
        questions I'd actually be willing to answer before I got impatient
        and bought something myself. On a website I'm already giving the
        store a lot of information for free. It knows what I click on and
        which products I pass over.
      </p>
      <p>
        The trouble is that I might click on an expensive jacket just to
        see why on earth it costs that much. I'd rather the store didn't
        take that as an invitation to show me more expensive jackets.
      </p>
      <p>
        With Capital One Research, we built a web store where an assistant
        could show products and talk to a simulated customer at the same
        time. We could change how closely the customer's clicks reflected
        what they wanted. When the clicks were noisy, giving GPT-5.4 the
        full browsing history actually hurt compared with giving it just
        the conversation.
      </p>

      <h2>What I'd want the assistant to write down</h2>
      <p>
        Take a customer who picks a pruning saw with a non-slip grip over
        a cheaper one. I could write "willing to pay more for comfort"
        in their profile. That's quite a leap from a single purchase.
        Perhaps they liked the way the blade folded.
      </p>
      <p>
        Here's a case where we deliberately picked conversations in which
        a similar concern came up in several different contexts. The
        customer never gave us a general rule about handles.
      </p>
      <Handles />
      <p>
        Before the customer said anything about can openers, the assistant
        was already paying attention to grip. I like this example because
        it gives me a fairly precise idea of what a useful memory would
        look like. I want to keep the guess about comfort alongside the
        occasions when the customer explained why they disliked a handle.
        If the next purchase contradicts the guess, I can go back and see
        how strong the evidence was.
      </p>
      <p>
        We tried asking the assistant to record the evidence for each
        preference, leave room for things it didn't know and use those
        notes to choose its opening recommendations. In a small trial it
        found the right product sooner on later visits.
      </p>
      <Figure caption="We changed the instructions along with the notes, so we can't tell how much each helped. The first set of recommendations counts as one turn. We counted an unsuccessful search as ten.">
        <ShoppingTurns />
      </Figure>
      <p>
        The part I'd most like to test next is when the assistant should
        bring up an old preference. If all the can openers cost about the
        same, I'd be happy for it to start with comfortable ones. If the
        padded one costs twice as much, I think it's time to ask me.
      </p>
    </>
  );
}

export function Hockey() {
  return (
    <>
      <p>
        I study both economics and computer science. Fantasy hockey is
        probably where the two have overlapped most for me. Even if I
        could predict exactly how many goals every player would score
        this season, I'd still have to figure out how to bid for them.
      </p>
      <p>
        In <Link to={notePath('bela')}>BELA</Link>, the shopper has preferences
        that I can gradually figure out. In a draft, the person across
        from me can figure me out too. I wanted to see whether a language
        model would change its strategy depending on who it was up against.
      </p>
      <p>
        Suppose you've claimed a player for $100. I think he's worth $110,
        but I know you'll match any bid up to $150. What should I bid?
      </p>

      <Auction />

      <p>
        I'd be tempted to bid $149. You'd have less money to spend when
        a player I really want comes up. Now suppose you made that claim
        hoping I'd challenge you, and you have no intention of matching.
        I've just spent my pick and overpaid for a player I didn't want.
      </p>
      <p>
        That's why I proposed FantasyClash. I could give the models the
        same hockey statistics and change only who they were drafting
        against. We used historical NHL games to score their lineups, so
        a reasonable decision could still turn out badly. That's a
        property I wanted in the game, though it made the results quite
        a bit harder to interpret.
      </p>

      <h2>What I could learn from the bids</h2>
      <p>
        I'd have a hard time defending the claim that a model understood
        its opponent because it won a season. Maybe its goalie had a
        terrific week. So I wrote strategies with rules we could recognize
        in the other team's response. The one above, Loyalist, matches bids
        up to a fixed multiple of the list price, provided it can still
        afford the rest of its roster.
      </p>
      <p>
        We let an agent called Terra play against Loyalist twice. In one
        draft we gave Terra a copy of Loyalist's instructions. Look at
        where Terra placed its bids.
      </p>
      <Figure caption="Each dot is a challenge in the paired drafts from the 2015 season. Filled dots are bids close enough to the limit to make the rival pay almost the maximum or to win the player for a little more.">
        <Bids />
      </Figure>
      <p>
        What I really wanted was for Terra to learn the rule by playing.
        We tried asking agents to keep track of their opponents. They wrote
        a lot more about the other teams, with little change in average rank.
        I think there's a good reason the draft is hard to learn from.
        Every time you match my bid, I learn that you were willing to pay
        <em> at least</em> that much. I still have no idea how much higher
        you would've gone.
      </p>
      <p>
        To find out, I have to risk getting stuck with a player. I'd love
        to know when a model would take that risk early in a draft purely
        for the chance to use the answer later.
      </p>
    </>
  );
}
