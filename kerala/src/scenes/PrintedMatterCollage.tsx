import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {MicroHud} from '../components/MicroHud';
import {FONT_ML, FONT_SANS} from '../styles/fonts';

interface CardProps {
  appearFrame: number;
  left: number;
  top: number;
  width: number;
  height: number;
  zIndex: number;
  children: React.ReactNode;
}

const PopCard: React.FC<CardProps> = ({
  appearFrame,
  left,
  top,
  width,
  height,
  zIndex,
  children,
}) => {
  const frame = useCurrentFrame();
  if (frame < appearFrame) return null;

  const local = frame - appearFrame;
  const scale = interpolate(local, [0, 3], [0.97, 1], {
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(local, [0, 2], [0.85, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width,
        height,
        zIndex,
        overflow: 'hidden',
        transform: `scale(${scale})`,
        opacity,
        boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Part 3 (17.73s - 24.80s, frames 532..744, local 0..212):
 * Rapid Swiss graphic design & Kerala photo collage ("9 / Applications / Printed Matter").
 */
export const PrintedMatterCollage: React.FC = () => {
  const frame = useCurrentFrame();
  const sectionLetter =
    frame < 80 ? 'A' : frame < 130 ? 'B' : frame < 170 ? 'C' : 'D';

  // Generate halftone palm-grid dots once
  const dots: Array<{x: number; y: number; r: number}> = [];
  for (let row = 0; row < 20; row++) {
    for (let col = 0; col < 30; col++) {
      const wave =
        Math.sin(col * 0.25 + row * 0.15) * 0.5 +
        Math.cos((col - 15) * 0.22) * 0.5;
      const inPalmArc =
        Math.hypot(col - 14, (row - 9) * 1.4) < 8.5 && row < 15;
      dots.push({
        x: 12 + col * 19,
        y: 12 + row * 19,
        r: inPalmArc ? 3.2 : wave > 0.25 ? 2.2 : 1.1,
      });
    }
  }

  return (
    <AbsoluteFill style={{backgroundColor: '#ffffff'}}>
      <MicroHud
        topLeft="9"
        topCenter="Applications"
        bottomLeft={sectionLetter}
        bottomCenter="Printed Matter"
        color="#111111"
      />

      {/* Base ghost grid behind center card */}
      <div
        style={{
          position: 'absolute',
          left: 604,
          top: 229,
          width: 678,
          height: 618,
          border: '1px solid #d4d4d4',
          zIndex: 1,
        }}
      />

      {/* 1. f0: Center white typography card: God's Own Country */}
      <PopCard
        appearFrame={0}
        left={600}
        top={232}
        width={550}
        height={422}
        zIndex={4}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(255,255,255,0.92)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 94,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 0.96,
            color: '#222222',
            textAlign: 'center',
          }}
        >
          <span>God&apos;s</span>
          <span>Own</span>
          <span>Country</span>
        </div>
      </PopCard>

      {/* 2. f0: Left lighthouse portrait card labeled Alleppey */}
      <PopCard
        appearFrame={0}
        left={292}
        top={465}
        width={438}
        height={615}
        zIndex={3}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0190.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 30%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            textShadow: '0 2px 10px rgba(0,0,0,0.4)',
          }}
        >
          Alleppey
        </div>
      </PopCard>

      {/* 3. f13: Right Fort Kochi yellow facade with white Kerala */}
      <PopCard
        appearFrame={13}
        left={1150}
        top={434}
        width={550}
        height={550}
        zIndex={5}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0256.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 55%',
            filter: 'brightness(0.88)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 72,
            fontWeight: 600,
            letterSpacing: '-0.035em',
            color: '#ffffff',
            textShadow: '0 3px 16px rgba(0,0,0,0.35)',
          }}
        >
          Kerala
        </div>
      </PopCard>

      {/* 4. f24: Top-right white coastal atlas monograph */}
      <PopCard
        appearFrame={24}
        left={1350}
        top={40}
        width={370}
        height={490}
        zIndex={4}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#fafafa',
            border: '1px solid #e4e4e4',
            padding: '28px 30px',
            fontFamily: FONT_SANS,
            color: '#222222',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{fontSize: 10, color: '#666'}}>Kerala Coastal Monograph</div>
          <div>
            <div style={{fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.2}}>
              Backwaters, Monsoon &amp; Maritime Heritage
            </div>
            <div style={{fontSize: 10, color: '#666', marginTop: 14, lineHeight: 1.45}}>
              Field documentation across Fort Kochi, Alleppey canals, and backwater shorelines.
              10°N coastal ecological archive.
            </div>
          </div>
          <div style={{fontSize: 9, color: '#888'}}>Edition 01 — November</div>
        </div>
      </PopCard>

      {/* 5. f35: Top-left bright yellow Kerala Dispatch card */}
      <PopCard
        appearFrame={35}
        left={10}
        top={95}
        width={620}
        height={445}
        zIndex={5}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f4ea50',
            padding: '18px 22px',
            fontFamily: FONT_SANS,
            color: '#191919',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 600}}>
            <span>Kerala Dispatch</span>
            <span>Kerala Archive</span>
          </div>
          <div
            style={{
              marginLeft: '50%',
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
            }}
          >
            Exploring Coastline Memory &amp; Living Tropical Landscapes
          </div>
          <div style={{marginLeft: '50%', fontSize: 10, color: '#444'}}>
            Issue 02 — Fort Kochi / Alleppey
          </div>
        </div>
      </PopCard>

      {/* 6. f44: Bottom-left repeating KL typographic specimen */}
      <PopCard
        appearFrame={44}
        left={30}
        top={455}
        width={358}
        height={505}
        zIndex={6}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f7f7f5',
            padding: '26px 22px',
            fontFamily: FONT_SANS,
            fontSize: 46,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1.24,
            color: '#181818',
          }}
        >
          <div>KL01KL</div>
          <div>KL04KL</div>
          <div>KL07KL</div>
          <div>KL10KL</div>
          <div>KL14KL</div>
          <div>Kerala</div>
        </div>
      </PopCard>

      {/* 7. f52: Bottom-right warm portrait under Malayalam signage */}
      <PopCard
        appearFrame={52}
        left={1512}
        top={560}
        width={408}
        height={520}
        zIndex={6}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0032.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 35%',
            filter: 'saturate(1.2) contrast(1.06)',
          }}
        />
      </PopCard>

      {/* 8. f63: Top-center graph grid with giant geometric K */}
      <PopCard
        appearFrame={63}
        left={564}
        top={34}
        width={372}
        height={372}
        zIndex={7}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f6f6f4',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width={372}
            height={372}
            viewBox="0 0 372 372"
            style={{position: 'absolute', inset: 0}}
          >
            {Array.from({length: 25}).map((_, i) => (
              <React.Fragment key={i}>
                <line
                  x1={i * 15}
                  y1={0}
                  x2={i * 15}
                  y2={372}
                  stroke="#d5d5d2"
                  strokeWidth={1}
                />
                <line
                  x1={0}
                  y1={i * 15}
                  x2={372}
                  y2={i * 15}
                  stroke="#d5d5d2"
                  strokeWidth={1}
                />
              </React.Fragment>
            ))}
          </svg>
          <span
            style={{
              position: 'relative',
              fontFamily: FONT_SANS,
              fontSize: 300,
              fontWeight: 700,
              color: '#1b1b1b',
              lineHeight: 0.9,
            }}
          >
            K
          </span>
        </div>
      </PopCard>

      {/* 9. f69: Bottom-center minimalist chart card */}
      <PopCard
        appearFrame={69}
        left={560}
        top={696}
        width={378}
        height={264}
        zIndex={8}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f8f8f8',
            border: '1px solid #e2e2e2',
            padding: 18,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{fontFamily: FONT_SANS, fontSize: 10, fontWeight: 600, color: '#333'}}>
            MALABAR MONSOON INDEX — COASTAL RAINFALL SCALE
          </div>
          <svg width={340} height={180} viewBox="0 0 340 180">
            <rect x={20} y={10} width={300} height={150} fill="none" stroke="#999" strokeWidth={1} />
            <polyline
              points="35,140 85,122 140,86 195,48 255,34 305,28"
              fill="none"
              stroke="#111"
              strokeWidth={1.6}
            />
            <polyline
              points="35,148 85,135 140,115 195,90 255,75 305,62"
              fill="none"
              stroke="#666"
              strokeWidth={1.2}
            />
            {[35, 85, 140, 195, 255, 305].map((x, idx) => (
              <circle
                key={idx}
                cx={x}
                cy={[140, 122, 86, 48, 34, 28][idx]}
                r={3}
                fill="#111"
              />
            ))}
          </svg>
        </div>
      </PopCard>

      {/* 10. f80: Upper-center-right bold red Kerala wall portrait */}
      <PopCard
        appearFrame={80}
        left={980}
        top={60}
        width={436}
        height={598}
        zIndex={9}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0105.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 35%',
          }}
        />
      </PopCard>

      {/* 11. f100: Bottom-right blue halftone dot pattern */}
      <PopCard
        appearFrame={100}
        left={1318}
        top={656}
        width={568}
        height={396}
        zIndex={10}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#1754b2',
          }}
        >
          <svg width={568} height={396} viewBox="0 0 568 396">
            {dots.map((d, idx) => (
              <circle key={idx} cx={d.x} cy={d.y} r={d.r} fill="#ffffff" opacity={0.92} />
            ))}
          </svg>
        </div>
      </PopCard>

      {/* 12. f108: Right vertical Malayalam typography specimen card */}
      <PopCard
        appearFrame={108}
        left={1432}
        top={74}
        width={420}
        height={535}
        zIndex={11}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f5f4f0',
            padding: '28px 34px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 14,
            alignContent: 'center',
            fontFamily: FONT_ML,
            fontSize: 40,
            fontWeight: 700,
            color: '#191919',
            textAlign: 'center',
          }}
        >
          {[
            'അ', 'ആ', 'ഇ', 'ഈ',
            'ഉ', 'ഊ', 'എ', 'ഏ',
            'ക', 'ഖ', 'ഗ', 'ഘ',
            'ച', 'ജ', 'ട', 'ത',
            'ന', 'പ', 'മ', 'ര',
          ].map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </div>
      </PopCard>

      {/* 13. f115: Center geometric orbit diagram */}
      <PopCard
        appearFrame={115}
        left={485}
        top={342}
        width={530}
        height={375}
        zIndex={12}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(255,255,255,0.94)',
            border: '1px solid #d9d9d9',
          }}
        >
          <svg width={530} height={375} viewBox="0 0 530 375">
            <circle cx={195} cy={188} r={118} fill="#eaeef4" stroke="#222" strokeWidth={1.3} />
            <circle cx={195} cy={188} r={62} fill="none" stroke="#222" strokeWidth={1.2} />
            <line x1={195} y1={70} x2={445} y2={188} stroke="#222" strokeWidth={1.2} />
            <line x1={195} y1={306} x2={445} y2={188} stroke="#222" strokeWidth={1.2} />
            <circle cx={445} cy={188} r={14} fill="#ea7e24" stroke="#222" strokeWidth={1.2} />
            <circle cx={142} cy={188} r={4} fill="#ea7e24" />
          </svg>
        </div>
      </PopCard>

      {/* 14. f122: Top-left wide Fort Kochi photo with giant bold white Kerala */}
      <PopCard
        appearFrame={122}
        left={0}
        top={0}
        width={768}
        height={434}
        zIndex={13}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0257.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 55%',
            filter: 'brightness(0.86) contrast(1.08)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 156,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            color: '#ffffff',
          }}
        >
          Kerala
        </div>
      </PopCard>

      {/* 15. f129: Bottom-left close-up eye/window portrait */}
      <PopCard
        appearFrame={129}
        left={200}
        top={434}
        width={550}
        height={565}
        zIndex={14}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0023.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 42%',
            filter: 'contrast(1.08)',
          }}
        />
      </PopCard>

      {/* 16. f136: Upper-right cyan/amber warm editorial card */}
      <PopCard
        appearFrame={136}
        left={1070}
        top={30}
        width={526}
        height={720}
        zIndex={15}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background:
              'linear-gradient(155deg, #74cbe8 0%, #c6dfea 38%, #f28a1d 70%, #d45b08 100%)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 34,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 120,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: 'rgba(255,255,255,0.28)',
              lineHeight: 0.9,
            }}
          >
            KL
          </div>
          <div
            style={{
              fontFamily: FONT_ML,
              fontSize: 44,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.88)',
            }}
          >
            കേരളം
          </div>
        </div>
      </PopCard>

      {/* 17. f142: Bottom-right monochrome glass reflection portrait + Fort Kochi */}
      <PopCard
        appearFrame={142}
        left={1260}
        top={742}
        width={440}
        height={338}
        zIndex={16}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0248.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 50%',
            filter: 'grayscale(1) contrast(1.22) brightness(0.9)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 18,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#ffffff',
          }}
        >
          Fort Kochi
        </div>
      </PopCard>

      {/* 18. f148: Far-right acid yellow Kerala specimen card */}
      <PopCard
        appearFrame={148}
        left={1604}
        top={78}
        width={254}
        height={530}
        zIndex={17}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#e9f224',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#111111',
          }}
        >
          <div style={{fontFamily: FONT_ML, fontSize: 42, fontWeight: 700}}>
            കേരളം
          </div>
          <div style={{fontFamily: FONT_SANS, fontSize: 13, fontWeight: 600, lineHeight: 1.4}}>
            9.9312° N
            <br />
            76.2673° E
            <br />
            Arabian Sea Coast
          </div>
        </div>
      </PopCard>

      {/* 19. f162: Center-left giant bold K poster */}
      <PopCard
        appearFrame={162}
        left={200}
        top={136}
        width={786}
        height={568}
        zIndex={18}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f4f4f2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT_SANS,
            fontSize: 520,
            fontWeight: 700,
            color: '#1c1c1c',
            lineHeight: 0.9,
          }}
        >
          K
        </div>
      </PopCard>

      {/* 20. f168: Bottom-center coastal couple photo with white Kerala */}
      <PopCard
        appearFrame={168}
        left={558}
        top={510}
        width={550}
        height={560}
        zIndex={19}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0263.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 35%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 22,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            textShadow: '0 2px 12px rgba(0,0,0,0.35)',
          }}
        >
          Kerala
        </div>
      </PopCard>

      {/* 21. f176: Right lush palm street portrait labeled Kochi */}
      <PopCard
        appearFrame={176}
        left={1195}
        top={10}
        width={520}
        height={740}
        zIndex={20}
      >
        <Img
          src={staticFile('media/photos/IMG-20261123-WA0186.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 35%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontFamily: FONT_SANS,
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            textShadow: '0 2px 12px rgba(0,0,0,0.45)',
          }}
        >
          Kochi
        </div>
      </PopCard>

      {/* 22. f186: Weight / scale specimen card */}
      <PopCard
        appearFrame={186}
        left={1060}
        top={696}
        width={300}
        height={356}
        zIndex={21}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f7f7f5',
            padding: '24px 26px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignContent: 'space-around',
            fontFamily: FONT_SANS,
            fontSize: 36,
            color: '#191919',
          }}
        >
          <span style={{fontWeight: 400}}>300</span>
          <span style={{fontWeight: 400, fontStyle: 'italic'}}>300</span>
          <span style={{fontWeight: 500}}>400</span>
          <span style={{fontWeight: 500, fontStyle: 'italic'}}>400</span>
          <span style={{fontWeight: 600}}>500</span>
          <span style={{fontWeight: 600, fontStyle: 'italic'}}>500</span>
          <span style={{fontWeight: 700}}>600</span>
          <span style={{fontWeight: 700, fontStyle: 'italic'}}>600</span>
          <span style={{fontWeight: 700}}>700</span>
          <span style={{fontWeight: 700, fontStyle: 'italic'}}>700</span>
        </div>
      </PopCard>

      {/* 23. f196: Final crisp blue geometric circle overlay */}
      <PopCard
        appearFrame={196}
        left={932}
        top={34}
        width={260}
        height={260}
        zIndex={22}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            backgroundColor: '#3f76c9',
          }}
        />
      </PopCard>
    </AbsoluteFill>
  );
};
