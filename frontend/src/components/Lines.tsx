import { Fragment } from 'react'

/** 콘텐츠 문자열의 \n 을 <br>로 렌더링 */
export default function Lines({ text }: { text: string }) {
  const parts = text.split('\n')
  return (
    <>
      {parts.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  )
}
