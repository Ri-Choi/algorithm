import { solution } from '../solutions/1-1.세수중최소값.js';

describe('세 수 중 최소값', () => {
  test('세 개의 양수를 입력하면 가장 작은 수를 반환한다', () => {
    expect(solution(3, 1, 2)).toBe(1);
  });

  test('이미 오름차순으로 정렬된 입력에서도 최소값을 반환한다', () => {
    expect(solution(1, 2, 3)).toBe(1);
  });

  test('내림차순으로 정렬된 입력에서도 최소값을 반환한다', () => {
    expect(solution(3, 2, 1)).toBe(1);
  });

  test('세 수가 모두 같은 경우 해당 값을 반환한다', () => {
    expect(solution(2, 2, 2)).toBe(2);
  });

  test('음수가 포함된 경우에도 최소값을 올바르게 반환한다', () => {
    expect(solution(-1, 2, 3)).toBe(-1);
  });

  test('모두 음수인 경우 가장 작은 음수를 반환한다', () => {
    expect(solution(-5, -2, -3)).toBe(-5);
  });

  test('0이 포함된 경우 0을 최소값으로 처리한다', () => {
    expect(solution(0, 1, 2)).toBe(0);
  });

  test('소수점 숫자가 포함된 경우에도 최소값을 반환한다', () => {
    expect(solution(1.5, 1.2, 1.8)).toBe(1.2);
  });
});
