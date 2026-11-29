import React from 'react';
import { ChevronDown, Delete, Menu, Plus, Search, Trash2, X } from 'lucide-react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { PERSONAS } from '../data/personas';
import { CameraRig, CameraKeyframe } from '../engine/CameraRig';
import { TouchPointer, TouchWaypoint } from '../engine/TouchPointer';
import { BlinkingCaret } from '../engine/Typewriter';
import { PhoneFrame } from './PhoneFrame';
import { UserAvatar } from './UserAvatar';

export const G = {
  studioBg: '#F3F3F5',
  bg: '#FFFFFF',
  surface: '#F8FAFD',
  hairline: '#E0E2E7',
  text: '#1F1F1F',
  muted: '#5F6368',
  blue: '#1A73E8',
  blueBg: '#D2E3FC',
  blueText: '#174EA6',
  workBg: '#E8F0FE',
  workText: '#1967D2',
  sageBg: '#E6F4EA',
  sageBar: '#1E8E3E',
  sageText: '#137333',
  amberBg: '#FEF7E0',
  amberBar: '#F9AB00',
  amberText: '#B06000',
  greyBg: '#F1F3F4',
  greyBar: '#5F6368',
  greyText: '#3C4043',
  red: '#EA4335',
};

// Phone 3-Day Grid Geometry inside 390x844 PhoneFrame:
// - Status bar: y = 0..48
// - App bar: y = 48..100 (52px)
// - Day headers: y = 100..158 (58px)
// - Grid top: y = 158
// - Time rail: x = 0..42 (42px)
// - 3 Columns across 348px -> 116px per column!
//   Col 0 center x = 42 + 58 = 100
//   Col 1 center x = 42 + 116 + 58 = 216
//   Col 2 center x = 42 + 232 + 58 = 332
const COL_W = 116;
const HOUR_H = 52;
const HOURS = ['9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM'];
const yForHour = (h24: number) => (h24 - 9) * HOUR_H;

interface MobileEventBlockProps {
  title: string;
  sub?: string;
  bg: string;
  bar: string;
  color: string;
  topPx: number;
  heightPx: number;
  opacity?: number;
  scale?: number;
  shadow?: boolean;
  muted?: boolean;
}

export const MobileEventBlock: React.FC<MobileEventBlockProps> = ({
  title,
  sub,
  bg,
  bar,
  color,
  topPx,
  heightPx,
  opacity = 1,
  scale = 1,
  shadow = false,
  muted = false,
}) => (
  <div
    style={{
      position: 'absolute',
      top: topPx,
      left: 3,
      right: 3,
      height: heightPx,
      backgroundColor: bg,
      borderLeft: `3.5px solid ${bar}`,
      borderRadius: 6,
      padding: '5px 7px',
      color,
      fontFamily: 'Roboto, sans-serif',
      opacity: muted ? opacity * 0.72 : opacity,
      transform: `scale(${scale})`,
      boxShadow: shadow ? '0 10px 24px rgba(0,0,0,0.24)' : '0 1px 2px rgba(0,0,0,0.06)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}
  >
    <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.15 }}>{title}</div>
    {sub && (
      <div style={{ fontSize: 9.5, fontWeight: 500, opacity: 0.85, marginTop: 2 }}>
        {sub}
      </div>
    )}
  </div>
);

export interface DayHeader {
  dow: string;
  date: string;
  isToday?: boolean;
}

export const GoogleCalendarMobileChrome: React.FC<{
  monthLabel: string;
  todayNum: string;
  days: DayHeader[];
  slideOffsetPx?: number;
  gridScrollPx?: number;
  showTimeNeedle?: boolean;
  floatingOverlay?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  monthLabel,
  todayNum,
  days,
  slideOffsetPx = 0,
  gridScrollPx = 0,
  showTimeNeedle = true,
  floatingOverlay,
  children,
}) => {
  const colTrackWidth = days.length * COL_W;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: G.bg, position: 'relative' }}>
      {/* Authentic Google Calendar Mobile Top Bar (52px) */}
      <div
        style={{
          height: 52,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Menu size={20} color={G.muted} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontSize: 19, fontWeight: 500, color: G.text }}>{monthLabel}</span>
            <ChevronDown size={16} color={G.text} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Search size={18} color={G.muted} />
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 4,
              border: `1.5px solid ${G.muted}`,
              borderTopWidth: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 9.5,
              fontWeight: 700,
              color: G.muted,
            }}
          >
            {todayNum}
          </div>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              backgroundColor: '#111111',
              color: '#FFFFFF',
              fontSize: 10.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            R
          </div>
        </div>
      </div>

      {/* Sliding 3-Day / Multi-Week Grid */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', transform: `translateX(${slideOffsetPx}px)` }}>
          {/* Sticky Day Headers (58px) */}
          <div style={{ height: 58, display: 'flex', borderBottom: `1px solid ${G.hairline}` }}>
            <div style={{ width: 42, flexShrink: 0, backgroundColor: G.bg, zIndex: 5 }} />
            <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
              <div
                style={{
                  width: colTrackWidth,
                  height: '100%',
                  display: 'flex',
                  transform: `translateX(${gridScrollPx}px)`,
                }}
              >
                {days.map((d, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: COL_W,
                      flexShrink: 0,
                      borderLeft: `1px solid ${G.hairline}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 2,
                    }}
                  >
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.6, color: d.isToday ? G.blue : G.muted }}>
                      {d.dow}
                    </span>
                    <span
                      style={{
                        fontSize: 16.5,
                        fontWeight: 500,
                        color: d.isToday ? '#FFFFFF' : G.text,
                        backgroundColor: d.isToday ? G.blue : 'transparent',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {d.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hourly Grid */}
          <div style={{ flex: 1, display: 'flex', position: 'relative', overflow: 'hidden' }}>
            <div style={{ width: 42, flexShrink: 0, position: 'relative', backgroundColor: G.bg, zIndex: 5 }}>
              {HOURS.map((h, i) => (
                <div
                  key={h}
                  style={{
                    position: 'absolute',
                    top: i * HOUR_H - 6,
                    right: 6,
                    fontSize: 9.5,
                    color: G.muted,
                  }}
                >
                  {i > 0 ? h : ''}
                </div>
              ))}
            </div>

            <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
              {HOURS.map((h, i) => (
                <div
                  key={h}
                  style={{
                    position: 'absolute',
                    top: i * HOUR_H,
                    left: 0,
                    right: 0,
                    borderTop: `1px solid #F1F3F4`,
                  }}
                />
              ))}

              {showTimeNeedle && (
                <div
                  style={{
                    position: 'absolute',
                    top: yForHour(12.25),
                    left: 0,
                    right: 0,
                    height: 1.5,
                    backgroundColor: G.red,
                    zIndex: 8,
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: -4,
                      top: -3.5,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      backgroundColor: G.red,
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  width: colTrackWidth,
                  height: '100%',
                  display: 'flex',
                  transform: `translateX(${gridScrollPx}px)`,
                }}
              >
                {children}
              </div>

              {floatingOverlay}
            </div>
          </div>
        </div>
      </div>

      {/* Google Calendar Mobile + FAB */}
      <div
        style={{
          position: 'absolute',
          right: 16,
          bottom: 24,
          width: 52,
          height: 52,
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          border: `1px solid ${G.hairline}`,
          boxShadow: '0 6px 18px rgba(0,0,0,0.16)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 15,
        }}
      >
        <Plus size={26} color={G.blue} />
      </div>
    </div>
  );
};

export const MobileFridayCol: React.FC<{ isMonth1?: boolean; includeOrderDinner?: boolean }> = ({
  isMonth1 = false,
  includeOrderDinner = false,
}) => (
  <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
    {isMonth1 ? (
      <MobileEventBlock title="Move to BLR 🎉" sub="10 AM" bg={G.sageBg} bar={G.sageBar} color={G.sageText} topPx={yForHour(10)} heightPx={58} />
    ) : (
      <MobileEventBlock title="Standup" sub="9:30 AM" bg={G.workBg} bar={G.blue} color={G.workText} topPx={yForHour(9.5)} heightPx={46} />
    )}
    <MobileEventBlock title="1:1 Sync" sub="1 PM" bg={G.workBg} bar={G.blue} color={G.workText} topPx={yForHour(13)} heightPx={50} />
    <MobileEventBlock title="Sprint Review" sub="3:30 PM" bg={G.workBg} bar={G.blue} color={G.workText} topPx={yForHour(15.5)} heightPx={52} />
    {includeOrderDinner && (
      <MobileEventBlock title="Order dinner" sub="8 PM" bg={G.amberBg} bar={G.amberBar} color={G.amberText} topPx={yForHour(18)} heightPx={48} />
    )}
  </div>
);

/** Clean static October empty-weekend calendar used during App-Switcher cross-slides */
export const OctoberEmptyPhoneView: React.FC = () => (
  <GoogleCalendarMobileChrome
    monthLabel="October"
    todayNum="17"
    days={[
      { dow: 'FRI', date: '16' },
      { dow: 'SAT', date: '17', isToday: true },
      { dow: 'SUN', date: '18' },
    ]}
  >
    <MobileFridayCol includeOrderDinner />
    <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
      <MobileEventBlock title="Laundry" sub="11 AM" bg={G.greyBg} bar={G.greyBar} color={G.greyText} topPx={yForHour(11)} heightPx={54} />
    </div>
    <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
  </GoogleCalendarMobileChrome>
);

/**
 * Same-view SAT -> SUN delay drag (zero off-screen bezel clipping).
 */
const MobileSameWeekDragBeat: React.FC<{
  lf: number;
  duration: number;
  globalStart: number;
  monthLabel: string;
  todayNum: string;
  days: [DayHeader, DayHeader, DayHeader];
  exploreTitle: string;
  startHour: number;
  endHour: number;
  laundryDropsAt?: number;
  includeOrderDinner?: boolean;
}> = ({
  lf,
  duration,
  globalStart,
  monthLabel,
  todayNum,
  days,
  exploreTitle,
  startHour,
  endHour,
  laundryDropsAt = 0,
  includeOrderDinner = true,
}) => {
  const { fps } = useVideoConfig();

  const slideOffsetPx = interpolate(lf, [0, 7], [70, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const dragStart = 8;
  const dragEnd = duration - 10;
  const dragT = interpolate(lf, [dragStart, dragEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const curX = interpolate(dragT, [0, 1], [0, COL_W]);
  const curY = interpolate(dragT, [0, 1], [0, (endHour - startHour) * HOUR_H]);

  const startTouchY = 158 + yForHour(startHour) + 28;
  const endTouchY = 158 + yForHour(endHour) + 28;

  const laundryPop = spring({
    frame: Math.max(0, lf - laundryDropsAt),
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  const waypoints: TouchWaypoint[] = [
    { frame: globalStart + 0, x: 202, y: startTouchY - 12, opacity: 1 },
    { frame: globalStart + dragStart - 1, x: 216, y: startTouchY, opacity: 1 },
    { frame: globalStart + dragEnd, x: 332, y: endTouchY, opacity: 1 },
    { frame: globalStart + duration, x: 332, y: endTouchY, opacity: 1 },
  ];

  return (
    <CameraRig
      keyframes={[
        { frame: globalStart, scale: 1.62, x: 0, y: 6 },
        { frame: globalStart + duration, scale: 1.68, x: -1.5, y: 4 },
      ]}
      backgroundColor={G.studioBg}
    >
      <PhoneFrame
        pointer={
          <TouchPointer
            waypoints={waypoints}
            tapFrames={[globalStart + dragStart, globalStart + dragEnd]}
            dragRanges={[[globalStart + dragStart, globalStart + dragEnd]]}
            origin="top-left"
          />
        }
      >
        <GoogleCalendarMobileChrome monthLabel={monthLabel} todayNum={todayNum} days={days} slideOffsetPx={slideOffsetPx}>
          <MobileFridayCol includeOrderDinner={includeOrderDinner} />
          <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
            {lf >= laundryDropsAt && (
              <MobileEventBlock
                title="Laundry"
                sub="11 AM"
                bg={G.greyBg}
                bar={G.greyBar}
                color={G.greyText}
                topPx={yForHour(11)}
                heightPx={54}
                scale={laundryDropsAt > 0 ? interpolate(laundryPop, [0, 1], [0.88, 1]) : 1}
                opacity={laundryDropsAt > 0 ? interpolate(laundryPop, [0, 1], [0.2, 1]) : 1}
              />
            )}
            <div style={{ transform: `translate(${curX}px, ${curY}px)`, position: 'relative', zIndex: 12 }}>
              <MobileEventBlock
                title={exploreTitle}
                sub={dragT > 0.65 ? 'Next Sun →' : `${startHour > 12 ? startHour - 12 : startHour} PM`}
                bg={G.blueBg}
                bar={G.blue}
                color={G.blueText}
                topPx={yForHour(startHour)}
                heightPx={56}
                shadow={lf >= dragStart && lf < dragEnd}
              />
            </div>
          </div>
          <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
        </GoogleCalendarMobileChrome>
      </PhoneFrame>
    </CameraRig>
  );
};

/**
 * Week-paging drag: lifts card inside SAT -> moves to SUN -> holds cleanly inside screen
 * while the 6-column weekend track scrolls smoothly underneath to next weekend!
 * Zero edge clipping on bezel.
 */
const MobileWeekPagerBeat: React.FC<{
  lf: number;
  duration: number;
  globalStart: number;
  monthLabel: string;
  todayNum: string;
  nextTodayNum: string;
  week1Days: [DayHeader, DayHeader, DayHeader];
  week2Days: [DayHeader, DayHeader, DayHeader];
  exploreTitle: string;
  startHour: number;
  endHour: number;
}> = ({
  lf,
  duration,
  globalStart,
  monthLabel,
  todayNum,
  nextTodayNum,
  week1Days,
  week2Days,
  exploreTitle,
  startHour,
  endHour,
}) => {
  const grabF = 7;
  const pullRightF = 16;
  const scrollEndF = duration - 10;
  const dropF = duration - 7;

  // Lift & bring toward SUN (col 2, max left 232px inside 348px track) -> never crosses right edge!
  const pullT = interpolate(lf, [grabF, pullRightF], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const scrollT = interpolate(lf, [pullRightF, scrollEndF], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const gridScrollPx = -scrollT * 3 * COL_W;
  const floatLeftPx = interpolate(pullT, [0, 1], [COL_W + 3, 2 * COL_W + 3]);
  const floatTopPx = interpolate(scrollT, [0, 1], [yForHour(startHour), yForHour(endHour)]);
  const isHolding = lf >= grabF && lf < dropF;

  const startTouchY = 158 + yForHour(startHour) + 28;
  const endTouchY = 158 + yForHour(endHour) + 28;

  const waypoints: TouchWaypoint[] = [
    { frame: globalStart + 0, x: 204, y: startTouchY - 10, opacity: 1 },
    { frame: globalStart + grabF, x: 216, y: startTouchY, opacity: 1 },
    { frame: globalStart + pullRightF, x: 326, y: startTouchY, opacity: 1 },
    { frame: globalStart + dropF, x: 332, y: endTouchY, opacity: 1 },
    { frame: globalStart + duration, x: 332, y: endTouchY, opacity: 1 },
  ];

  const renderWeekendCols = () => (
    <>
      <MobileFridayCol includeOrderDinner />
      <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
        <MobileEventBlock title="Laundry" sub="11 AM" bg={G.greyBg} bar={G.greyBar} color={G.greyText} topPx={yForHour(11)} heightPx={54} />
      </div>
      <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
    </>
  );

  return (
    <CameraRig
      keyframes={[
        { frame: globalStart, scale: 1.62, x: 0, y: 6 },
        { frame: globalStart + duration, scale: 1.66, x: 0, y: 5 },
      ]}
      backgroundColor={G.studioBg}
    >
      <PhoneFrame
        pointer={
          <TouchPointer
            waypoints={waypoints}
            tapFrames={[globalStart + grabF, globalStart + dropF]}
            dragRanges={[[globalStart + grabF, globalStart + dropF]]}
            origin="top-left"
          />
        }
      >
        <GoogleCalendarMobileChrome
          monthLabel={monthLabel}
          todayNum={scrollT > 0.55 ? nextTodayNum : todayNum}
          days={[...week1Days, ...week2Days]}
          gridScrollPx={gridScrollPx}
          floatingOverlay={
            <div
              style={{
                position: 'absolute',
                left: floatLeftPx,
                top: floatTopPx,
                width: COL_W - 6,
                height: 56,
                zIndex: 18,
                pointerEvents: 'none',
              }}
            >
              <MobileEventBlock
                title={exploreTitle}
                sub={scrollT > 0.5 ? 'Next wk →' : `${startHour > 12 ? startHour - 12 : startHour} PM`}
                bg={G.blueBg}
                bar={G.blue}
                color={G.blueText}
                topPx={0}
                heightPx={56}
                shadow={isHolding}
              />
            </div>
          }
        >
          {renderWeekendCols()}
          {renderWeekendCols()}
        </GoogleCalendarMobileChrome>
      </PhoneFrame>
    </CameraRig>
  );
};

/**
 * Part 1 (global 0..434 -> 0s..14.47s): Fast-paced 6-Month Calendar Montage -> Month 6 Silence
 */
export const MobileCalendarMontage: React.FC = () => {
  const frame = useCurrentFrame(); // 0..434
  const { fps } = useVideoConfig();

  // Month 1 (0..66 -> 0..2.2s): May — Move to BLR + adds Explore Bengaluru
  if (frame < 66) {
    const explorePop = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 14, stiffness: 210 } });
    return (
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.12, x: 0, y: 0 },
          { frame: 28, scale: 1.54, x: 0, y: 8 },
          { frame: 66, scale: 1.62, x: 0, y: 7 },
        ]}
        backgroundColor={G.studioBg}
      >
        <PhoneFrame
          pointer={
            <TouchPointer
              waypoints={[
                { frame: 0, x: 180, y: 310, opacity: 0 },
                { frame: 14, x: 205, y: 295, opacity: 1 },
                { frame: 32, x: 216, y: 290, opacity: 1 },
                { frame: 66, x: 216, y: 290, opacity: 1 },
              ]}
              tapFrames={[34]}
              origin="top-left"
            />
          }
        >
          <GoogleCalendarMobileChrome
            monthLabel="May"
            todayNum="15"
            days={[
              { dow: 'FRI', date: '15', isToday: true },
              { dow: 'SAT', date: '16' },
              { dow: 'SUN', date: '17' },
            ]}
          >
            <MobileFridayCol isMonth1 />
            <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
              {frame >= 34 && (
                <MobileEventBlock
                  title="Explore Bengaluru"
                  sub="11 AM"
                  bg={G.blueBg}
                  bar={G.blue}
                  color={G.blueText}
                  topPx={yForHour(11)}
                  heightPx={58}
                  scale={interpolate(explorePop, [0, 1], [0.86, 1])}
                  opacity={interpolate(explorePop, [0, 1], [0.2, 1])}
                />
              )}
            </div>
            <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
          </GoogleCalendarMobileChrome>
        </PhoneFrame>
      </CameraRig>
    );
  }

  // Month 2 (66..112 -> 46f): June — Laundry arrives on SAT; Explore pushed to SUN
  if (frame < 112) {
    return (
      <MobileSameWeekDragBeat
        lf={frame - 66}
        duration={46}
        globalStart={66}
        monthLabel="June"
        todayNum="13"
        days={[
          { dow: 'FRI', date: '12' },
          { dow: 'SAT', date: '13', isToday: true },
          { dow: 'SUN', date: '14' },
        ]}
        exploreTitle="Explore Bengaluru"
        startHour={11}
        endHour={13}
        laundryDropsAt={36}
        includeOrderDinner={false}
      />
    );
  }

  // Month 3 (112..152 -> 40f): July — Explore BLR (5x) paged into next weekend (no clipping!)
  if (frame < 152) {
    return (
      <MobileWeekPagerBeat
        lf={frame - 112}
        duration={40}
        globalStart={112}
        monthLabel="July"
        todayNum="18"
        nextTodayNum="25"
        week1Days={[
          { dow: 'FRI', date: '17' },
          { dow: 'SAT', date: '18', isToday: true },
          { dow: 'SUN', date: '19' },
        ]}
        week2Days={[
          { dow: 'FRI', date: '24' },
          { dow: 'SAT', date: '25', isToday: true },
          { dow: 'SUN', date: '26' },
        ]}
        exploreTitle="Explore BLR (5x)"
        startHour={13}
        endHour={14.5}
      />
    );
  }

  // Month 4 (152..190 -> 38f): August — Explore BLR (12x) SAT -> SUN
  if (frame < 190) {
    return (
      <MobileSameWeekDragBeat
        lf={frame - 152}
        duration={38}
        globalStart={152}
        monthLabel="August"
        todayNum="15"
        days={[
          { dow: 'FRI', date: '14' },
          { dow: 'SAT', date: '15', isToday: true },
          { dow: 'SUN', date: '16' },
        ]}
        exploreTitle="Explore BLR (12x)"
        startHour={13.5}
        endHour={15.5}
      />
    );
  }

  // Month 5 (190..226 -> 36f): September — Explore BLR (19x) paged into next weekend (no clipping!)
  if (frame < 226) {
    return (
      <MobileWeekPagerBeat
        lf={frame - 190}
        duration={36}
        globalStart={190}
        monthLabel="September"
        todayNum="12"
        nextTodayNum="19"
        week1Days={[
          { dow: 'FRI', date: '11' },
          { dow: 'SAT', date: '12', isToday: true },
          { dow: 'SUN', date: '13' },
        ]}
        week2Days={[
          { dow: 'FRI', date: '18' },
          { dow: 'SAT', date: '19', isToday: true },
          { dow: 'SUN', date: '20' },
        ]}
        exploreTitle="Explore BLR (19x)"
        startHour={14}
        endHour={16}
      />
    );
  }

  // Month 6 Arrival (226..270 -> 44f): October settles with Explore BLR (23x) on SUN 1 PM
  if (frame < 270) {
    const lf = frame - 226;
    const slideOffsetPx = interpolate(lf, [0, 8], [70, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    return (
      <CameraRig
        keyframes={[
          { frame: 226, scale: 1.62, x: 0, y: 5 },
          { frame: 270, scale: 1.66, x: -2, y: 4 },
        ]}
        backgroundColor={G.studioBg}
      >
        <PhoneFrame
          pointer={
            <TouchPointer
              waypoints={[
                { frame: 226, x: 332, y: 460, opacity: 1 },
                { frame: 270, x: 332, y: 394, opacity: 1 },
              ]}
              origin="top-left"
            />
          }
        >
          <GoogleCalendarMobileChrome
            monthLabel="October"
            todayNum="17"
            days={[
              { dow: 'FRI', date: '16' },
              { dow: 'SAT', date: '17', isToday: true },
              { dow: 'SUN', date: '18' },
            ]}
            slideOffsetPx={slideOffsetPx}
          >
            <MobileFridayCol includeOrderDinner />
            <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
              <MobileEventBlock title="Laundry" sub="11 AM" bg={G.greyBg} bar={G.greyBar} color={G.greyText} topPx={yForHour(11)} heightPx={54} />
            </div>
            <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
              <MobileEventBlock
                title="Explore BLR (23x)"
                sub="1 PM"
                bg={G.blueBg}
                bar={G.blue}
                color={G.blueText}
                topPx={yForHour(13)}
                heightPx={56}
                muted
              />
            </div>
          </GoogleCalendarMobileChrome>
        </PhoneFrame>
      </CameraRig>
    );
  }

  // Month 6 Silence (270..434 -> 9.0s..14.47s):
  // Smooth spring-animated Delete bottom sheet -> exact Trash hit (348, 776) -> tap blank SUN ->
  // Smooth spring-animated "Add title" sheet -> types "Sun" -> hesitates -> backspaces -> taps exact X (30, 544) -> settles at scale 1.12!
  const lf = frame - 270; // 0..164

  const deleteSheetUp = spring({ frame: Math.max(0, lf - 22), fps, config: { damping: 20, stiffness: 260 } });
  const deleteSheetDown = interpolate(lf, [52, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const deleteSheetP = lf >= 22 && lf < 60 ? deleteSheetUp * (1 - deleteSheetDown) : 0;

  const deletedExplore = lf >= 54;

  const addSheetUp = spring({ frame: Math.max(0, lf - 76), fps, config: { damping: 20, stiffness: 250 } });
  const addSheetDown = interpolate(lf, [152, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const addSheetP = lf >= 76 && lf < 160 ? addSheetUp * (1 - addSheetDown) : 0;

  // Typing "Sun" -> hesitation -> backspace back to empty title in silence
  let typedTitle = '';
  let activeKey = '';
  if (lf >= 88 && lf < 140) {
    if (lf < 93) {
      typedTitle = 'S';
      activeKey = 'S';
    } else if (lf < 98) {
      typedTitle = 'Su';
      activeKey = 'U';
    } else if (lf < 118) {
      typedTitle = 'Sun';
      if (lf < 102) activeKey = 'N';
    } else if (lf < 123) {
      typedTitle = 'Su';
      activeKey = 'DEL';
    } else if (lf < 128) {
      typedTitle = 'S';
      activeKey = 'DEL';
    } else {
      typedTitle = '';
      if (lf < 132) activeKey = 'DEL';
    }
  }

  const scrimOpacity = Math.max(deleteSheetP, addSheetP) * 0.16;

  // Exact target coordinates inside 390x844 PhoneFrame:
  // - Delete Sheet height = 112 (top = 732): Trash 40x40 center = (348, 776)
  // - Blank SUN 12 PM = (332, 340)
  // - Add Title Sheet height = 324 (top = 520): Close X 20x20 at left:20, top:14 -> center = (30, 544)
  const waypoints: TouchWaypoint[] = [
    { frame: 270 + 0, x: 332, y: 394, opacity: 1 },
    { frame: 270 + 20, x: 332, y: 394, opacity: 1 },  // Tap Explore BLR (23x) at lf=22
    { frame: 270 + 48, x: 348, y: 776, opacity: 1 },  // Tap Trash inside Delete sheet at lf=52
    { frame: 270 + 72, x: 332, y: 340, opacity: 1 },  // Tap blank SUN at lf=74
    { frame: 270 + 132, x: 332, y: 340, opacity: 1 }, // Hesitate as "Sun" erases back to empty
    { frame: 270 + 150, x: 30, y: 544, opacity: 1 },  // Tap exact X close button at lf=152
    { frame: 270 + 164, x: 195, y: 820, opacity: 1 }, // Reach bottom Home bar ready for iOS swipe!
  ];

  const keyframes: CameraKeyframe[] = [
    { frame: 270, scale: 1.66, x: -2, y: 4 },
    { frame: 294, scale: 1.72, x: -2, y: -4 },
    { frame: 324, scale: 1.72, x: -2, y: -6 },
    { frame: 348, scale: 1.74, x: -1, y: -10 }, // Smooth view onto Add Title + Keyboard
    { frame: 416, scale: 1.72, x: 0, y: -8 },
    { frame: 434, scale: 1.12, x: 0, y: 0 },    // Matches MobileAppDeckStage start at f=434!
  ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={G.studioBg}>
      <PhoneFrame
        overlay={
          <>
            {scrimOpacity > 0.005 && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: `rgba(0,0,0,${scrimOpacity})`,
                  zIndex: 32,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Smooth Delete Bottom Sheet (height 112 -> top 732 -> Trash center (348, 776)) */}
            {deleteSheetP > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 112,
                  backgroundColor: '#FFFFFF',
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  boxShadow: '0 -12px 36px rgba(0,0,0,0.2)',
                  padding: '12px 22px 24px',
                  boxSizing: 'border-box',
                  transform: `translateY(${(1 - deleteSheetP) * 120}px)`,
                  zIndex: 35,
                }}
              >
                <div style={{ width: 38, height: 4, borderRadius: 999, backgroundColor: '#DADCE0', margin: '0 auto 10px' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 48 }}>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: G.text }}>Explore Bengaluru</div>
                    <div style={{ fontSize: 12.5, color: G.muted, marginTop: 2 }}>Moved 23 times since May</div>
                  </div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      backgroundColor: '#F1F3F4',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={18} color={G.text} />
                  </div>
                </div>
              </div>
            )}

            {/* Smooth "Add title" Bottom Sheet + Keyboard (height 324 -> top 520 -> X center (30, 544)) */}
            {addSheetP > 0.01 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 324,
                  backgroundColor: '#FFFFFF',
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  boxShadow: '0 -12px 40px rgba(0,0,0,0.22)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transform: `translateY(${(1 - addSheetP) * 336}px)`,
                  zIndex: 36,
                }}
              >
                <div style={{ padding: '14px 20px 10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <X size={20} color={G.muted} />
                    <span
                      style={{
                        padding: '6px 14px',
                        borderRadius: 999,
                        backgroundColor: G.blueBg,
                        color: G.blueText,
                        fontSize: 13,
                        fontWeight: 700,
                        opacity: typedTitle.length > 0 ? 0.9 : 0.45,
                      }}
                    >
                      Save
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 21,
                      color: typedTitle.length > 0 ? G.text : G.muted,
                      fontWeight: typedTitle.length > 0 ? 500 : 400,
                      paddingBottom: 8,
                      borderBottom: `1.5px solid ${G.blue}`,
                      display: 'flex',
                      alignItems: 'center',
                      minHeight: 30,
                    }}
                  >
                    {typedTitle.length > 0 ? (
                      <>
                        <span>{typedTitle}</span>
                        <BlinkingCaret color={G.blue} height={22} />
                      </>
                    ) : (
                      <>
                        <BlinkingCaret color={G.blue} height={22} />
                        <span style={{ marginLeft: 4, opacity: 0.45 }}>Add title</span>
                      </>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: G.muted, marginTop: 8 }}>
                    Sun, Oct 18 · 12:00 – 1:00 PM
                  </div>
                </div>

                {/* iOS Keyboard with active key press feedback */}
                <div style={{ backgroundColor: '#D1D5DB', padding: '9px 6px 24px', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {['QWERTYUIOP', 'ASDFGHJKL'].map((row, rIdx) => (
                    <div key={rIdx} style={{ display: 'flex', justifyContent: 'center', gap: 5 }}>
                      {row.split('').map((k) => {
                        const pressed = activeKey === k;
                        return (
                          <div
                            key={k}
                            style={{
                              width: 31,
                              height: 36,
                              borderRadius: 5,
                              backgroundColor: pressed ? '#AEB4BC' : '#FFFFFF',
                              boxShadow: '0 1px 0 rgba(0,0,0,0.22)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 14,
                              fontWeight: 500,
                              color: '#111',
                              transform: pressed ? 'scale(0.95)' : 'scale(1)',
                            }}
                          >
                            {k}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 5 }}>
                    {'ZXCVBNM'.split('').map((k) => (
                      <div
                        key={k}
                        style={{
                          width: 31,
                          height: 36,
                          borderRadius: 5,
                          backgroundColor: '#FFFFFF',
                          boxShadow: '0 1px 0 rgba(0,0,0,0.22)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 14,
                          fontWeight: 500,
                          color: '#111',
                        }}
                      >
                        {k}
                      </div>
                    ))}
                    <div
                      style={{
                        width: 42,
                        height: 36,
                        borderRadius: 5,
                        backgroundColor: activeKey === 'DEL' ? '#8E959F' : '#B4BAC4',
                        boxShadow: '0 1px 0 rgba(0,0,0,0.22)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#111',
                      }}
                    >
                      <Delete size={16} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 1 }}>
                    <div style={{ width: 190, height: 32, borderRadius: 5, backgroundColor: '#FFFFFF', boxShadow: '0 1px 0 rgba(0,0,0,0.22)' }} />
                  </div>
                </div>
              </div>
            )}
          </>
        }
        pointer={
          <TouchPointer
            waypoints={waypoints}
            tapFrames={[270 + 22, 270 + 52, 270 + 74, 270 + 152]}
            origin="top-left"
          />
        }
      >
        <GoogleCalendarMobileChrome
          monthLabel="October"
          todayNum="17"
          days={[
            { dow: 'FRI', date: '16' },
            { dow: 'SAT', date: '17', isToday: true },
            { dow: 'SUN', date: '18' },
          ]}
        >
          <MobileFridayCol includeOrderDinner />
          <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
            <MobileEventBlock title="Laundry" sub="11 AM" bg={G.greyBg} bar={G.greyBar} color={G.greyText} topPx={yForHour(11)} heightPx={54} />
          </div>
          <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
            {!deletedExplore && (
              <MobileEventBlock
                title="Explore BLR (23x)"
                sub="1 PM"
                bg={G.blueBg}
                bar={G.blue}
                color={G.blueText}
                topPx={yForHour(13)}
                heightPx={56}
                muted
              />
            )}
          </div>
        </GoogleCalendarMobileChrome>
      </PhoneFrame>
    </CameraRig>
  );
};

/**
 * Part 3 & 4a (Sequence from 612, duration 198 -> global 612..810 -> 20.4s..27.0s):
 * - local 0..18 (global 612..630): Zooms onto top October bar
 * - local 18 (global 630 = 21.0s): iOS Push Notification ("Request accepted") drops cleanly!
 * - local 78..198 (global 690..810): SAT | SUN | MON -> Coffee ☕ SAT 11 AM -> Laundry dragged to MON 6 PM -> Explore BLR ✓!
 */
export const MobileCalendarPayoff: React.FC = () => {
  const frame = useCurrentFrame(); // 0..198 (global 612..810)
  const { fps } = useVideoConfig();

  const notifSlide = spring({
    frame: Math.max(0, frame - 18), // global 630
    fps,
    config: { damping: 16, stiffness: 190 },
  });
  const showNotif = frame >= 18 && frame < 84;

  const isPayoff = frame >= 78;
  const coffeePop = spring({ frame: Math.max(0, frame - 88), fps, config: { damping: 14, stiffness: 210 } });
  const exploreFinalPop = spring({ frame: Math.max(0, frame - 170), fps, config: { damping: 14, stiffness: 210 } });

  // SAT (col 0 = x 100) -> MON (col 2 = x 332) => +232px
  const dragT = interpolate(frame, [116, 158], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const dragX = interpolate(dragT, [0, 1], [0, 2 * COL_W]);
  const dragY = interpolate(dragT, [0, 1], [0, yForHour(18) - yForHour(12.4)]);

  const keyframes: CameraKeyframe[] = [
    { frame: 0, scale: 1.12, x: 0, y: 0 },
    { frame: 22, scale: 1.58, x: 0, y: 16 },
    { frame: 76, scale: 1.58, x: 0, y: 16 },
    { frame: 88, scale: 1.64, x: 0, y: 4 },
    { frame: 175, scale: 1.7, x: 0, y: 3 },
    { frame: 198, scale: 1.72, x: 0, y: 3 },
  ];

  const waypoints: TouchWaypoint[] = [
    { frame: 0, x: 200, y: 780, opacity: 0.9 },
    { frame: 46, x: 195, y: 92, opacity: 1 },  // Tap top iOS notification at lf=48 (global 660)
    { frame: 78, x: 120, y: 240, opacity: 1 },
    { frame: 88, x: 100, y: 290, opacity: 1 }, // Add Coffee ☕ on SAT 11AM
    { frame: 112, x: 100, y: 365, opacity: 1 }, // Hold Laundry
    { frame: 158, x: 332, y: 655, opacity: 1 }, // Drop Laundry onto MON 6 PM
    { frame: 170, x: 100, y: 382, opacity: 1 }, // Tap SAT 1PM -> Explore BLR ✓
    { frame: 198, x: 100, y: 382, opacity: 1 },
  ];

  const days: DayHeader[] = !isPayoff
    ? [
        { dow: 'FRI', date: '16' },
        { dow: 'SAT', date: '17', isToday: true },
        { dow: 'SUN', date: '18' },
      ]
    : [
        { dow: 'SAT', date: '24', isToday: true },
        { dow: 'SUN', date: '25' },
        { dow: 'MON', date: '26' },
      ];

  return (
    <CameraRig keyframes={keyframes} backgroundColor={G.studioBg}>
      <PhoneFrame
        overlay={
          showNotif ? (
            <div
              style={{
                position: 'absolute',
                left: 12,
                right: 12,
                top: 52,
                backgroundColor: '#111111',
                color: '#FFFFFF',
                borderRadius: 18,
                padding: '12px 14px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.32)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                transform: `translateY(${(1 - notifSlide) * -120}px)`,
                opacity: interpolate(notifSlide, [0, 1], [0, 1]),
                zIndex: 50,
              }}
            >
              <Img
                src={staticFile('images/icon.png')}
                style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid #333' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 0.8, color: '#A3A3A3', textTransform: 'uppercase' }}>
                  Nayaab · Request accepted
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2, lineHeight: 1.2 }}>
                  Ananya approved Saturday Filter Coffee ☕
                </div>
                <div style={{ fontSize: 11, color: '#D4D4D4', marginTop: 2 }}>
                  Sat 11 AM · Koramangala
                </div>
              </div>
              <UserAvatar persona={PERSONAS.ananya} size={32} borderColor="#FFFFFF" />
            </div>
          ) : null
        }
        pointer={
          <TouchPointer
            waypoints={waypoints}
            tapFrames={[48, 88, 116, 158, 170]}
            dragRanges={[[116, 158]]}
            origin="top-left"
          />
        }
      >
        <GoogleCalendarMobileChrome
          monthLabel="October"
          todayNum={isPayoff ? '24' : '17'}
          days={days}
          showTimeNeedle={!isPayoff}
        >
          {!isPayoff ? (
            <>
              <MobileFridayCol includeOrderDinner />
              <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
                <MobileEventBlock title="Laundry" sub="11 AM" bg={G.greyBg} bar={G.greyBar} color={G.greyText} topPx={yForHour(11)} heightPx={54} />
              </div>
              <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
            </>
          ) : (
            <>
              {/* SAT (col 0) */}
              <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }}>
                {frame >= 88 && (
                  <MobileEventBlock
                    title="Coffee ☕"
                    sub="11 AM · Nayaab"
                    bg="#111111"
                    bar="#000000"
                    color="#FFFFFF"
                    topPx={yForHour(11)}
                    heightPx={62}
                    scale={interpolate(coffeePop, [0, 1], [0.86, 1])}
                    opacity={interpolate(coffeePop, [0, 1], [0.2, 1])}
                  />
                )}
                <div
                  style={{
                    transform: `translate(${dragX}px, ${dragY}px)`,
                    position: 'relative',
                    zIndex: 12,
                  }}
                >
                  <MobileEventBlock
                    title="Laundry"
                    sub={dragT > 0.78 ? 'Mon 6 PM' : '12:30 PM'}
                    bg={G.greyBg}
                    bar={G.greyBar}
                    color={G.greyText}
                    topPx={frame >= 88 ? yForHour(12.4) : yForHour(11)}
                    heightPx={54}
                    shadow={frame >= 116 && frame < 158}
                  />
                </div>
                {frame >= 170 && (
                  <MobileEventBlock
                    title="Explore BLR ✓"
                    sub="1 PM · Walk"
                    bg={G.sageBg}
                    bar={G.sageBar}
                    color={G.sageText}
                    topPx={yForHour(12.6)}
                    heightPx={58}
                    scale={interpolate(exploreFinalPop, [0, 1], [0.86, 1])}
                    opacity={interpolate(exploreFinalPop, [0, 1], [0.2, 1])}
                  />
                )}
              </div>
              <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
              <div style={{ width: COL_W, flexShrink: 0, borderLeft: `1px solid ${G.hairline}`, position: 'relative' }} />
            </>
          )}
        </GoogleCalendarMobileChrome>
      </PhoneFrame>
    </CameraRig>
  );
};
