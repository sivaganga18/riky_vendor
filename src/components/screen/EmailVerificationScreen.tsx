import React, { useCallback, useEffect, useState } from 'react';
import ContainerView from '../common/ContainerView';
import EmailVerificationLayout from '../screenComponents/EmailVerification/EmailVerificationLayout';

type Props = {
  email: string;
  initialSeconds?: number;
  onVerify: (code: string) => Promise<void> | void;
  onResend: () => Promise<void> | void;
  onBack: () => void;
};

export default function EmailVerificationScreen({
  email,
  initialSeconds = 300,
  onVerify,
  onResend,
  onBack,
}: Props) {
  const [code, setCode] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (secondsRemaining <= 0) return;
    const id = setInterval(
      () => setSecondsRemaining(prev => (prev > 0 ? prev - 1 : 0)),
      1000,
    );
    return () => clearInterval(id);
  }, [secondsRemaining]);

  const canResend = secondsRemaining === 0 && !loading;
  const canVerify = code.length === 6 && !loading;

  const handleResend = useCallback(async () => {
    if (!canResend) return;
    try {
      setError(null);
      await onResend();
      setCode('');
      setSecondsRemaining(initialSeconds);
    } catch (e: any) {
      setError(e?.message || 'Failed to resend code');
    }
  }, [canResend, onResend, initialSeconds]);

  const submitVerify = useCallback(async () => {
    if (!canVerify) return;
    try {
      setLoading(true);
      setError(null);
      await onVerify(code);
    } catch (e: any) {
      setError(e?.message || 'Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [canVerify, onVerify, code]);

  const onOtpChange = (t: string) => {
    const v = t.replace(/\D/g, '').slice(0, 6);
    setCode(v);
    if (v.length === 6) {
      // Attempt auto-verify
      // Defer slightly to let UI update
      setTimeout(() => submitVerify(), 50);
    }
  };

  return (
    <ContainerView>
      <EmailVerificationLayout
        email={email}
        code={code}
        onChangeCode={onOtpChange}
        secondsRemaining={secondsRemaining}
        canResend={canResend}
        onResend={handleResend}
        canVerify={canVerify}
        loading={loading}
        onVerify={submitVerify}
        error={error}
        onBack={onBack}
      />
    </ContainerView>
  );
}
