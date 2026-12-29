/**
 * ZihinPark Deterministic Math Verification Engine
 * Safely evaluates arithmetic, rational operations, percentages, and 1st-degree equations
 * without eval() or Function() so math answers and AI-generated problems are mathematically verified.
 */

export interface MathVerificationResult {
  valid: boolean;
  numericValue?: number;
  formattedValue?: string;
  error?: string;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(num: number, den: number): { num: number; den: number } {
  if (den === 0) throw new Error('Payda sıfır olamaz.');
  const sign = den < 0 ? -1 : 1;
  const g = gcd(num, den);
  return { num: (sign * num) / g, den: Math.abs(den) / g };
}

/**
 * Safe recursive-descent arithmetic expression evaluator.
 * Supports +, -, *, /, ^, parentheses, decimal numbers (dot or Turkish comma).
 */
export function evaluateSafeMathExpression(rawExpr: string): MathVerificationResult {
  const normalized = rawExpr
    .replace(/,/g, '.')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

  if (!normalized || !/^[0-9.+\-*/^()]+$/.test(normalized)) {
    return { valid: false, error: 'Geçersiz matematiksel ifade.' };
  }

  let pos = 0;

  function peek(): string {
    return normalized[pos] ?? '';
  }

  function consume(): string {
    return normalized[pos++] ?? '';
  }

  function parseExpression(): number {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      val = op === '+' ? val + right : val - right;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parsePower();
      if (op === '/') {
        if (Math.abs(right) < 1e-12) throw new Error('Sıfıra bölme hatası.');
        val /= right;
      } else {
        val *= right;
      }
    }
    return val;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (peek() === '^') {
      consume();
      const exp = parsePower();
      if (Math.abs(exp) > 20) throw new Error('Üs değeri çok büyük.');
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === '-') {
      consume();
      return -parseUnary();
    }
    if (peek() === '+') {
      consume();
      return parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    if (peek() === '(') {
      consume();
      const val = parseExpression();
      if (peek() !== ')') throw new Error('Kapanmayan parantez.');
      consume();
      return val;
    }
    const start = pos;
    while (/[0-9.]/.test(peek())) {
      consume();
    }
    if (start === pos) throw new Error('Sayı bekleniyordu.');
    const num = Number(normalized.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('Geçersiz sayı.');
    return num;
  }

  try {
    const result = parseExpression();
    if (pos !== normalized.length) {
      return { valid: false, error: 'İfade tam ayrıştırılamadı.' };
    }
    if (!Number.isFinite(result)) {
      return { valid: false, error: 'Sonuç tanımsız.' };
    }
    const rounded = Math.abs(result - Math.round(result)) < 1e-9
      ? Math.round(result)
      : Number(result.toFixed(6));
    return {
      valid: true,
      numericValue: rounded,
      formattedValue: String(rounded).replace('.', ','),
    };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'Hesaplama hatası.',
    };
  }
}

/**
 * Solves ax + b = c safely and returns exact verification.
 */
export function solveLinearEquation(a: number, b: number, c: number): MathVerificationResult {
  if (a === 0) {
    return { valid: false, error: 'x katsayısı 0 olamaz.' };
  }
  const x = (c - b) / a;
  const rounded = Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : Number(x.toFixed(4));
  return {
    valid: true,
    numericValue: rounded,
    formattedValue: String(rounded).replace('.', ','),
  };
}

function stripOptionalUnit(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s*(km|cm|mm|m|tl|birim|gün|saat|dk|dakika|sn|saniye|derece|°|%|n|j|w|kg|g|l|ml|°c)$/i, '')
    .trim();
}

/**
 * Compares a student's text/numeric answer with the canonical answer,
 * supporting Turkish comma decimals, fractions (e.g. -3/4), optional trailing units, and whitespace tolerance.
 */
export function verifyStudentMathAnswer(studentInput: string, expectedAnswer: string): boolean {
  const cleanA = studentInput.trim().toLowerCase().replace(/\s+/g, '');
  const cleanB = expectedAnswer.trim().toLowerCase().replace(/\s+/g, '');

  if (!cleanA) return false;
  if (cleanA === cleanB) return true;

  // Normalize Turkish comma vs dot
  if (cleanA.replace(/,/g, '.') === cleanB.replace(/,/g, '.')) return true;

  // Evaluate both as numeric expressions (with optional unit stripping if pure number + unit)
  const exprA = stripOptionalUnit(studentInput).replace(/\s+/g, '');
  const exprB = stripOptionalUnit(expectedAnswer).replace(/\s+/g, '');
  const evalA = evaluateSafeMathExpression(exprA);
  const evalB = evaluateSafeMathExpression(exprB);
  if (evalA.valid && evalB.valid && evalA.numericValue !== undefined && evalB.numericValue !== undefined) {
    return Math.abs(evalA.numericValue - evalB.numericValue) < 1e-6;
  }

  return false;
}

/**
 * Verifies a question item's mathVerificationExpr matches its correctAnswer.
 */
export function auditQuestionMath(expr: string | undefined, expectedAnswer: string): {
  checked: boolean;
  passed: boolean;
  computed?: string;
} {
  if (!expr) return { checked: false, passed: true };
  const evalRes = evaluateSafeMathExpression(expr);
  if (!evalRes.valid || evalRes.numericValue === undefined) {
    return { checked: true, passed: false };
  }
  const matches = verifyStudentMathAnswer(String(evalRes.numericValue), expectedAnswer);
  return {
    checked: true,
    passed: matches,
    computed: evalRes.formattedValue,
  };
}
