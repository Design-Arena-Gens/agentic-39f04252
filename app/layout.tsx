export const metadata = {
  title: 'Hyper-Realistic Gamer Portrait',
  description: '4K hyper-realistic photograph of young adult gamer streaming',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#000' }}>
        {children}
      </body>
    </html>
  )
}
