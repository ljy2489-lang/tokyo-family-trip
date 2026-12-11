"""정확한 한글 텍스트를 사용하는 일정표 PNG 두 장. python tools/create-itinerary-images.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import json, subprocess

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'exports';OUT.mkdir(exist_ok=True)
BG='#F7F5F0';NAVY='#182B40';MUTED='#626B72';LINE='#DEDCD6'
COL={'sight':'#527D65','night':'#182B40','food':'#C78642','shopping':'#8874A4','neutral':'#7A8186','rest':'#7A8186'}
REG='C:/Windows/Fonts/malgun.ttf';BOLD='C:/Windows/Fonts/malgunbd.ttf'
def font(size,bold=False):return ImageFont.truetype(BOLD if bold else REG,size)
def wrap(draw,text,f,width):
 lines=[];line=''
 for ch in text:
  if ch=='\n':lines.append(line);line='';continue
  if draw.textlength(line+ch,font=f)>width and line:lines.append(line);line=ch
  else:line+=ch
 if line:lines.append(line)
 return lines

def rows(variant):
 if variant=='ginza':return json.loads(subprocess.check_output(['node','tools/itinerary-data.mjs'],cwd=ROOT,text=True,encoding='utf-8'))
 return [
 [('07:00','청주공항 도착 · 출국 수속','neutral'),('09:45','RF322 · 청주공항 출발','neutral'),('11:55','나리타 T3 도착 · 입국·짐·공항 점심','food'),('13:30','공항 → 호텔 · 교통편 미정','neutral'),('15:00~15:30','호텔 체크인 · 짐 정리·수유·휴식','rest'),('16:00~16:50','가미나리몬 → 나카미세 → 센소지','sight'),('17:00','저녁 · 아사쿠사 이마한 / 스키야키','food'),('18:30','스카이트리 외관 · 야경','night'),('18:50','소라마치 쇼핑 · 수유·휴식 포함','shopping'),('20:00','호텔 복귀','neutral')],
 [('08:00','호텔 조식' if variant=='ginza' else '호텔 조식 · 포함 여부 확인','food'),('09:30','호텔 출발 · 지하철 이동','neutral'),('10:20','메이지신궁','sight'),('11:40','점심 · 큐슈 장가라 하라주쿠점 / 라멘','food'),('12:40','하라주쿠 쇼핑 · 한 구역 위주','shopping'),('13:40~14:40','카페 · 아기 낮잠·가족 휴식','rest'),('15:00','하치코 · 스크램블 교차로','sight'),('15:30','시부야 쇼핑','shopping'),('16:30','시부야 스카이 입장 · 일몰·야경','night'),('18:15','저녁 · d47 식당 / 일본 향토요리','food'),('20:15','호텔 복귀','neutral')],
 [('08:00','호텔 조식','food'),('09:00','호텔 출발','neutral'),('09:30','츠키지 장외시장','food'),('11:00' if variant=='ginza' else '10:00','점심 · 스시잔마이 본점 / 초밥','food'),('12:30' if variant=='ginza' else '11:15','긴자 쇼핑 · 마츠야·유니클로·MUJI 등','shopping'),*([('13:00','점심 · 케이테이 마츠야 긴자점 / 돈카츠','food')] if variant!='ginza' else []),('14:00~15:00','카페 · 수유·이유식·낮잠','rest'),('16:00~16:55','조조지 → 시바공원','sight'),('17:00','도쿄타워 외관 · 야경','night'),('18:15~19:30','아카짱혼포 도요스점' if variant=='ginza' else '아카짱혼포 긴시초점','shopping'),('19:30','저녁 · 라라포트 도요스 / 식당 미정' if variant=='ginza' else '저녁 · 코테가에시 / 몬자·오코노미야키','food'),('20:45' if variant=='kinshicho' else '21:00','호텔 복귀 · 귀국 짐 정리','neutral')],
 [('08:00','호텔 조식','food'),('11:00','체크아웃 · 프런트에 짐 보관','neutral'),('12:00','점심 · 케이테이 / 돈카츠' if variant=='ginza' else '숙소 주변 점심 · 식당 미정','food'),('13:00','호텔 주변 쇼핑 · 카페','shopping'),('14:00','호텔에서 짐 찾기 · 아기 준비','neutral'),('14:30','공항으로 출발 계획 · 이동수단 미정','neutral'),('16:00','나리타 T3 도착 목표 · 수속·이른 저녁','neutral'),('18:55','RF323 · 나리타 T3 출발','neutral'),('21:30','청주공항 도착','neutral')]
 ]

def create(variant):
 ginza=variant=='ginza';name='긴자 인터내셔널 호텔' if ginza else '케이세이 리치몬드 호텔 도쿄 긴시초'
 notes=[
 ['호텔 → 아사쿠사 → 스카이트리·소라마치 → 호텔', '이마한 6인+아기 좌석 예약 · 스카이트리 전망대는 입장하지 않음'],
 [('신바시 → 긴자선 → 오모테산도 → 치요다선 → 메이지진구마에' if ginza else '긴시초 → 한조몬선 → 오모테산도 → 치요다선 → 메이지진구마에'),('귀환: 시부야 → 긴자선 → 신바시' if ginza else '귀환: 시부야 → 한조몬선 → 긴시초'),'16:30 시부야 스카이 예약 우선 · 하라주쿠·쇼핑은 남는 시간에'],
 ['츠키지 → 긴자 → 조조지·도쿄타워 → '+('라라포트 도요스' if ginza else '아르카킷 긴시초'),('도요스점 쇼핑·저녁 → 긴자 호텔: 택시 이동' if ginza else '아카짱혼포 → 긴시초 호텔: 도보 복귀'),('도요스 저녁 식당은 미정 · 6인+아기 좌석 확인' if ginza else '철판 식당이 부담되면 같은 건물 오오토야 정식으로 대체 가능')],
 ['11시 체크아웃 후 짐 보관 · 호텔 주변에서 점심과 쇼핑','14시대 짐을 찾아 공항 이동 · 16시 전후 T3 도착 목표','버스·직통열차·전용차 미정 · 실제 편과 항공사 수속 마감 확인']]
 titles=['아사쿠사 · 스카이트리','메이지신궁 · 하라주쿠 · 시부야','츠키지 · 긴자 · 도쿄타워 · 아기용품','긴자 · 점심 · 나리타공항 · 귀국']
 if ginza:
  notes[0]=['센소지 → 택시 → 빈쵸 소라마치6층 저녁 → 쇼핑·수유 → 스카이트리 야경','빈쵸 성인6+아기1·유아 의자 예약 문의 · 피곤하면 쇼핑·야경 단축']
  notes[1]=['메이지신궁 → 빌즈 오모테산도7층 → 주변 쇼핑·낮잠 → 택시 → 시부야','빌즈·d47 6인+아기 좌석 예약 문의 · 16:30 시부야 스카이 입장 유지']
  notes[2]=['츠키지 → 긴자 쇼핑·낮잠 → 조조지·시바공원·도쿄타워 → 택시 → 도요스','18시 버바검프 저녁 → 19시30분 아카짱혼포 · 라라포트1관3층','식당 예약·유아 의자 확인 · 아기 컨디션에 따라 공원·쇼핑 단축']
 data=rows(variant);W=1500
 # Draw into a tall canvas and crop to measured content.
 im=Image.new('RGB',(W,4400),BG);d=ImageDraw.Draw(im)
 d.text((70,48),'도쿄 가족여행 일정',font=font(48,True),fill=NAVY)
 d.text((70,122),name,font=font(35,True),fill=NAVY)
 d.text((70,184),'2027. 2. 7(일) — 2. 10(수)  |  성인 6명 · 아기 1명 · 임산부 동행',font=font(27),fill=MUTED)
 for i,(k,t) in enumerate([('sight','관광·산책'),('night','야경'),('food','음식'),('shopping','쇼핑'),('rest','휴식·교통')]):
  x=70+i*270;d.ellipse((x,251,x+16,267),fill=COL[k]);d.text((x+28,238),t,font=font(24),fill=MUTED)
 y=298
 for day,items in enumerate(data):
  top=y;row_y=y+128;layouts=[]
  for tm,txt,cat in items:
   lines=wrap(d,txt,font(29),1050);layouts.append((row_y,tm,lines,cat));row_y+=max(51,len(lines)*40+10)
  footer_y=row_y+10;footer=[]
  for note in notes[day]:
   ls=wrap(d,note,font(24),1290);footer+=ls
  bottom=footer_y+len(footer)*37+30
  d.rounded_rectangle((55,top,W-55,bottom),radius=14,fill='#FFFDF9',outline=LINE,width=2)
  color=['#527D65','#426E9C','#C78642','#7A8186'][day]
  d.rounded_rectangle((55,top,67,bottom),radius=5,fill=color)
  d.text((89,top+22),f'DAY {day+1}  ·  2월 {7+day}일 ({["일","월","화","수"][day]})',font=font(32,True),fill=color)
  d.text((89,top+72),titles[day],font=font(26),fill=MUTED)
  for row_y,tm,lines,cat in layouts:
   d.text((90,row_y+3),tm,font=font(26,True),fill=NAVY)
   d.ellipse((320,row_y+17,332,row_y+29),fill=COL[cat])
   for j,line in enumerate(lines):d.text((351,row_y+j*40),line,font=font(29,cat=='rest'),fill=NAVY)
  d.line((90,footer_y-8,W-90,footer_y-8),fill=LINE,width=2)
  for j,line in enumerate(footer):d.text((90,footer_y+6+j*37),line,font=font(24),fill=MUTED)
  y=bottom+26
 footer=['시각은 예정 기준이며 교통·수속·대기에 따라 달라집니다. 모든 항공 시각은 현지 시각입니다.', '예약·영업·열차 시간표는 방문 전 확인하세요. 아기 이유식·임산부 식사 선택은 별도 준비.']
 for line in footer:
  for part in wrap(d,line,font(23),1350):d.text((70,y+5),part,font=font(23),fill=MUTED);y+=34
 y+=30;im=im.crop((0,0,W,y));path=OUT/f'tokyo-{variant}-itinerary.png';im.save(path,optimize=True)
 print(path.name,im.size)

for variant in ['kinshicho','ginza']:create(variant)
