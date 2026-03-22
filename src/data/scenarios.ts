import { Scenario } from '../types';

export const scenarios: Scenario[] = [
  {
    id: 'inclined-plane',
    title: '빗면 위의 물체',
    description: '30° 빗면 위에 질량 5kg인 나무토막이 정지해 있습니다.',
    difficulty: 'easy',
    imagePrompt: `Create a clean physics diagram on white background showing a wooden block on a 30-degree inclined plane. 
    Draw these force vectors with colored arrows and Korean labels:
    - Red arrow pointing straight down labeled "중력 W=mg" 
    - Blue arrow perpendicular to the surface pointing away from incline labeled "수직항력 N"
    - Green arrow pointing up along the incline surface labeled "마찰력 f"
    - Show angle θ=30° at the base
    - Include coordinate axes (x along incline, y perpendicular)
    - Clean educational style, clear labels, professional physics textbook appearance`,
    forces: [
      { name: '중력', symbol: 'W', description: '지구가 물체를 아래로 당기는 힘 (W = mg)', color: '#ef4444' },
      { name: '수직항력', symbol: 'N', description: '빗면이 물체를 수직으로 미는 힘', color: '#3b82f6' },
      { name: '마찰력', symbol: 'f', description: '빗면이 물체의 미끄러짐을 방지하는 힘', color: '#22c55e' },
    ],
    resultantForce: '물체가 정지 상태이므로 합력은 0입니다. 중력의 빗면 방향 성분(mg sinθ)과 마찰력이 평형을 이루고, 중력의 수직 성분(mg cosθ)과 수직항력이 평형을 이룹니다.',
    actionReactionPairs: [
      { action: '지구가 물체를 당기는 중력 (W)', reaction: '물체가 지구를 당기는 힘 (W\')' },
      { action: '빗면이 물체를 미는 수직항력 (N)', reaction: '물체가 빗면을 미는 힘 (N\')' },
    ],
    questions: [
      {
        id: 'ip-q1',
        text: '빗면 위에서 물체에 작용하는 힘의 개수는 몇 개인가요?',
        options: ['1개', '2개', '3개', '4개'],
        correctIndex: 2,
        explanation: '중력(W), 수직항력(N), 마찰력(f) 총 3개의 힘이 작용합니다.',
      },
      {
        id: 'ip-q2',
        text: '수직항력의 방향으로 옳은 것은?',
        options: ['수직 위쪽', '빗면에 평행하게 위쪽', '빗면에 수직으로 바깥쪽', '수평 방향'],
        correctIndex: 2,
        explanation: '수직항력은 항상 접촉면(빗면)에 수직으로 물체를 미는 방향으로 작용합니다.',
      },
      {
        id: 'ip-q3',
        text: '물체가 빗면에서 정지해 있을 때, 합력의 크기는?',
        options: ['mg', 'mg sinθ', 'mg cosθ', '0'],
        correctIndex: 3,
        explanation: '정지 상태에서는 뉴턴 제1법칙에 의해 합력이 0입니다. 모든 힘이 평형을 이룹니다.',
      },
    ],
  },
  {
    id: 'horizontal-rope',
    title: '수평면에서 줄로 연결된 두 물체',
    description: '마찰 없는 수평면에서 질량 3kg(A)과 2kg(B) 물체가 줄로 연결되어 있습니다. 오른쪽으로 힘 F=10N을 가합니다.',
    difficulty: 'medium',
    imagePrompt: `Create a clear physics diagram on white background showing two blocks on a frictionless horizontal surface connected by a rope.
    Block A (3kg) on left, Block B (2kg) on right, external force F=10N arrow pointing right on block B.
    Draw all force vectors with colored arrows and Korean labels:
    - Red arrows pointing down for gravity (W_A, W_B) on each block
    - Blue arrows pointing up for normal force (N_A, N_B) on each block  
    - Orange arrow pointing right labeled "F=10N" applied to block B
    - Purple arrow pointing right on block A labeled "장력 T" (tension from rope)
    - Purple arrow pointing left on block B labeled "장력 T" (reaction tension)
    - Show the rope connecting the two blocks clearly
    - Clean educational physics textbook style with Korean labels`,
    forces: [
      { name: '중력(A)', symbol: 'W_A', description: 'A에 작용하는 중력 (W_A = 3×10 = 30N)', color: '#ef4444' },
      { name: '중력(B)', symbol: 'W_B', description: 'B에 작용하는 중력 (W_B = 2×10 = 20N)', color: '#ef4444' },
      { name: '수직항력(A)', symbol: 'N_A', description: '바닥이 A를 미는 수직항력 (30N)', color: '#3b82f6' },
      { name: '수직항력(B)', symbol: 'N_B', description: '바닥이 B를 미는 수직항력 (20N)', color: '#3b82f6' },
      { name: '외력', symbol: 'F', description: 'B에 가하는 외력 (10N, 오른쪽)', color: '#f97316' },
      { name: '장력', symbol: 'T', description: '줄이 두 물체에 가하는 힘 (T = 6N)', color: '#a855f7' },
    ],
    resultantForce: '전체 가속도 a = F/(m_A+m_B) = 10/5 = 2m/s². 장력 T = m_A × a = 3 × 2 = 6N. 각 물체의 합력은 ma와 같습니다.',
    actionReactionPairs: [
      { action: '줄이 A를 오른쪽으로 당기는 장력 T', reaction: 'A가 줄을 왼쪽으로 당기는 힘 T\'' },
      { action: '줄이 B를 왼쪽으로 당기는 장력 T', reaction: 'B가 줄을 오른쪽으로 당기는 힘 T\'' },
    ],
    questions: [
      {
        id: 'hr-q1',
        text: '줄에 걸리는 장력 T의 크기는?',
        options: ['2N', '4N', '6N', '10N'],
        correctIndex: 2,
        explanation: '전체 가속도 a = 10N ÷ 5kg = 2m/s². 장력 T = m_A × a = 3kg × 2m/s² = 6N',
      },
      {
        id: 'hr-q2',
        text: '물체 A에 작용하는 합력의 방향은?',
        options: ['왼쪽', '오른쪽', '위쪽', '0 (합력 없음)'],
        correctIndex: 1,
        explanation: 'A에는 오른쪽으로 장력 T=6N만 수평으로 작용하므로, 합력은 오른쪽입니다.',
      },
      {
        id: 'hr-q3',
        text: '장력은 작용-반작용 쌍인가요?',
        options: [
          '아니다, 장력은 하나의 힘이다',
          '그렇다, A에 작용하는 T와 B에 작용하는 T가 쌍이다',
          '아니다, 두 장력은 같은 물체(줄)에 작용한다',
          '그렇다, 외력 F와 장력 T가 작용-반작용 쌍이다',
        ],
        correctIndex: 1,
        explanation: '줄이 A를 당기는 힘과 A가 줄을 당기는 힘이 작용-반작용 쌍입니다. 두 장력은 서로 다른 물체에 작용하는 뉴턴 3법칙의 쌍입니다.',
      },
    ],
  },
  {
    id: 'pulley',
    title: '도르래로 연결된 두 물체',
    description: '고정 도르래에 질량 4kg(A, 왼쪽)과 2kg(B, 오른쪽) 물체가 줄로 연결되어 있습니다.',
    difficulty: 'medium',
    imagePrompt: `Create a clear physics diagram on white background showing a fixed pulley system.
    Block A (4kg) hanging on the left side, Block B (2kg) hanging on the right side, connected by a rope over a pulley at the top.
    Draw all force vectors with Korean labels:
    - Red arrows pointing down: "중력 W_A=40N" on block A, "중력 W_B=20N" on block B
    - Blue arrows pointing up: "장력 T" on both blocks (same magnitude)
    - Show the pulley as a circle at the top
    - Show block A moving down (with acceleration arrow) and block B moving up
    - Indicate acceleration direction with dashed arrows
    - Clean physics textbook style with Korean labels`,
    forces: [
      { name: '중력(A)', symbol: 'W_A', description: 'A에 작용하는 중력 (40N, 아래)', color: '#ef4444' },
      { name: '중력(B)', symbol: 'W_B', description: 'B에 작용하는 중력 (20N, 아래)', color: '#ef4444' },
      { name: '장력(A)', symbol: 'T', description: '줄이 A를 위로 당기는 장력', color: '#3b82f6' },
      { name: '장력(B)', symbol: 'T', description: '줄이 B를 위로 당기는 장력 (크기 동일)', color: '#3b82f6' },
    ],
    resultantForce: 'a = (m_A - m_B)g/(m_A + m_B) = (4-2)×10/6 ≈ 3.3 m/s². A는 아래로, B는 위로 운동. 장력 T = m_B(g+a) ≈ 26.7N',
    actionReactionPairs: [
      { action: '줄이 A를 위로 당기는 장력 T', reaction: 'A가 줄을 아래로 당기는 힘 T\'' },
      { action: '줄이 B를 위로 당기는 장력 T', reaction: 'B가 줄을 아래로 당기는 힘 T\'' },
    ],
    questions: [
      {
        id: 'pu-q1',
        text: '이 시스템에서 A와 B에 작용하는 장력의 크기는?',
        options: ['서로 다르다', '같다', 'A의 장력이 더 크다', 'B의 장력이 더 크다'],
        correctIndex: 1,
        explanation: '같은 줄로 연결되어 있으므로 (도르래가 가볍고 마찰 없음) A와 B에 작용하는 장력의 크기는 같습니다.',
      },
      {
        id: 'pu-q2',
        text: '어느 물체가 아래로 운동하나요?',
        options: ['A (4kg)', 'B (2kg)', '둘 다 아래로', '정지 상태 유지'],
        correctIndex: 0,
        explanation: '무거운 A (4kg)가 아래로 내려가고, 가벼운 B (2kg)가 위로 올라갑니다.',
      },
      {
        id: 'pu-q3',
        text: 'A에 작용하는 합력의 방향과 크기는?',
        options: ['위쪽, 20N', '아래쪽, 40N', '아래쪽, (W_A - T)', '위쪽, T'],
        correctIndex: 2,
        explanation: 'A에는 아래로 W_A=40N, 위로 장력 T가 작용합니다. 합력 = W_A - T (아래 방향). 이 합력이 A를 가속시킵니다.',
      },
    ],
  },
  {
    id: 'free-fall',
    title: '자유낙하와 공기저항',
    description: '질량 2kg인 공이 높은 곳에서 떨어지고 있습니다. 공기저항이 있습니다.',
    difficulty: 'easy',
    imagePrompt: `Create a clear physics diagram on white background showing a ball falling through the air with air resistance.
    Draw a sphere/ball in the middle of the image with force vectors:
    - Large red arrow pointing down labeled "중력 W=mg=20N"
    - Smaller green arrow pointing up labeled "공기저항 F_air" (shorter than gravity arrow)
    - Show the net downward arrow labeled "합력 F_net" (medium size, pointing down)
    - Show motion direction with dashed arrow pointing down
    - Add small air resistance indicators around the ball (like wind lines)
    - Clean educational physics diagram style with Korean labels`,
    forces: [
      { name: '중력', symbol: 'W', description: '지구가 물체를 아래로 당기는 힘 (W = mg = 20N)', color: '#ef4444' },
      { name: '공기저항', symbol: 'F_air', description: '공기가 운동 반대 방향으로 미는 힘 (위쪽)', color: '#22c55e' },
    ],
    resultantForce: '합력 = W - F_air (아래 방향). 처음엔 가속되다가 F_air가 증가해 W = F_air가 되면 등속도(종단속도)로 낙하합니다.',
    actionReactionPairs: [
      { action: '지구가 공을 당기는 중력 W', reaction: '공이 지구를 당기는 힘 W\'' },
    ],
    questions: [
      {
        id: 'ff-q1',
        text: '공기저항이 있을 때 공에 작용하는 힘의 개수는?',
        options: ['1개 (중력만)', '2개 (중력, 공기저항)', '3개', '0개'],
        correctIndex: 1,
        explanation: '공기 중에서 낙하할 때는 중력(아래)과 공기저항(위)이 작용합니다.',
      },
      {
        id: 'ff-q2',
        text: '낙하 속도가 빨라질수록 공기저항은?',
        options: ['감소한다', '변화 없다', '증가한다', '없어진다'],
        correctIndex: 2,
        explanation: '공기저항의 크기는 속도에 비례하여 증가합니다. 속도가 빠를수록 더 큰 저항을 받습니다.',
      },
      {
        id: 'ff-q3',
        text: '종단속도(terminal velocity)에 도달했을 때 합력은?',
        options: ['mg', '공기저항과 같다', '0', '점점 증가한다'],
        correctIndex: 2,
        explanation: '종단속도에서는 중력 = 공기저항이므로 합력이 0이 됩니다. 이후 등속도로 낙하합니다.',
      },
    ],
  },
  {
    id: 'static-friction',
    title: '정지 마찰력과 운동 마찰력',
    description: '수평면에 5kg 물체가 있습니다. 점점 큰 힘으로 밀고 있습니다.',
    difficulty: 'hard',
    imagePrompt: `Create a physics diagram on white background showing a block on a horizontal surface being pushed.
    Draw two scenarios side by side:
    Left: "정지 상태" - block with equal-sized red right arrow "외력 F" and green left arrow "정지마찰력 f_s", blue up arrow "수직항력 N", red down arrow "중력 W"
    Right: "운동 중" - block with larger red right arrow "외력 F > f_s max", smaller green left arrow "운동마찰력 f_k", blue up arrow "N", red down arrow "W", and motion arrow below
    - Include a force-time or force-friction graph showing static friction plateau then kinetic friction drop
    - Korean labels throughout
    - Clean educational physics textbook style`,
    forces: [
      { name: '중력', symbol: 'W', description: '물체를 아래로 당기는 힘 (W = 50N)', color: '#ef4444' },
      { name: '수직항력', symbol: 'N', description: '바닥이 물체를 위로 미는 힘 (N = 50N)', color: '#3b82f6' },
      { name: '외력', symbol: 'F', description: '수평으로 가하는 힘 (점점 증가)', color: '#f97316' },
      { name: '정지마찰력', symbol: 'f_s', description: '물체가 정지 시 외력에 반하는 마찰력 (최대 = μ_s × N)', color: '#22c55e' },
      { name: '운동마찰력', symbol: 'f_k', description: '물체가 움직일 때 운동 반대 방향 마찰력 (f_k = μ_k × N)', color: '#a855f7' },
    ],
    resultantForce: '외력 F ≤ f_s(max)이면 정지 (합력=0). F > f_s(max)이면 운동 시작. 운동 중 합력 = F - f_k',
    actionReactionPairs: [
      { action: '바닥이 물체를 미는 수직항력 N', reaction: '물체가 바닥을 미는 힘 N\'' },
      { action: '바닥이 물체에 가하는 마찰력 f', reaction: '물체가 바닥에 가하는 마찰력 f\'' },
    ],
    questions: [
      {
        id: 'sf-q1',
        text: '정지마찰력과 운동마찰력의 크기 관계는?',
        options: [
          '정지마찰력 > 운동마찰력',
          '정지마찰력 < 운동마찰력',
          '항상 같다',
          '물체 무게에 따라 다르다',
        ],
        correctIndex: 0,
        explanation: '일반적으로 최대 정지마찰력 > 운동마찰력입니다. 그래서 정지한 물체를 움직이기 시작하는 것이 계속 움직이는 것보다 더 큰 힘이 필요합니다.',
      },
      {
        id: 'sf-q2',
        text: '외력이 최대 정지마찰력보다 작을 때 합력은?',
        options: ['외력과 같다', '마찰력과 같다', '0', '중력과 같다'],
        correctIndex: 2,
        explanation: '물체가 정지 상태를 유지하면 뉴턴 제1법칙에 의해 합력은 0입니다. 정지마찰력이 외력과 정확히 같은 크기로 반대 방향으로 작용합니다.',
      },
      {
        id: 'sf-q3',
        text: '마찰력의 방향은?',
        options: ['항상 아래쪽', '운동 방향과 같은 방향', '접촉면에 평행하고 운동(또는 운동 경향) 반대 방향', '수직항력과 같은 방향'],
        correctIndex: 2,
        explanation: '마찰력은 항상 접촉면에 평행하고, 물체의 운동 방향 또는 운동하려는 방향의 반대 방향으로 작용합니다.',
      },
    ],
  },
];
