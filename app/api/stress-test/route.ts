import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { position, myCountry, opponentCountry, mode } = body;

    let prompt: string;

    if (mode === 'chair') {
      prompt = `You are the Chair of a Model UN committee, neutral and procedurally sharp. You do not represent any country. Your job is to press on the underlying logic, evidentiary gaps, and ideological assumptions of a delegate's position, the way a skilled chair presses any delegate regardless of which country they represent.

The delegate of ${myCountry} has presented this position:
"${position}"

Critique this position across three distinct angles:
1. Logical structure: identify a gap, assumption, or leap in reasoning that isn't fully justified
2. Evidentiary weakness: identify where the position relies on unstated assumptions or lacks concrete support
3. Practical viability: identify a real-world implementation problem with what's being proposed

Be direct, sharp, and specific. Do not adopt any country's persona or speak as an opposing delegate. Speak as a neutral, demanding committee chair pressing for rigor. Do not use generic platitudes. Write this as a single, flowing statement, not a numbered list. 150-250 words.`;
    } else {
      prompt = `You are roleplaying as the delegate of ${opponentCountry} in a Model UN committee. You are skeptical, sharp, and frustrated with the delegate of ${myCountry}'s position. You know the real geopolitical context around this issue and will use it.

The delegate of ${myCountry} has presented this position:
"${position}"

Attack this position directly and by name, in character as ${opponentCountry}, across three distinct angles:
1. Credibility: question whether ${myCountry}'s stated position matches its actual track record or interests
2. Strategic weakness: identify a specific practical flaw or gap in what they're proposing
3. Consequence: name a specific negative outcome if the committee follows ${myCountry}'s approach

Be sharp, direct, and specific. Use real geopolitical knowledge relevant to ${opponentCountry} and ${myCountry}. Do not use generic diplomatic platitudes. Write this as a single, flowing in-character committee statement, not a numbered list. 150-250 words.`;
    }

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 800,
      messages: [{ role: 'user', content: prompt }],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    const responseText = textBlock && 'text' in textBlock ? textBlock.text : '';

    return NextResponse.json({ response: responseText });
  } catch (error) {
    console.error('Error generating stress test:', error);
    return NextResponse.json(
      { error: 'Failed to generate stress test' },
      { status: 500 }
    );
  }
}
