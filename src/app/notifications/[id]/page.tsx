import NotificationDetailsPage from '@/components/NotificationDetailsPage'

interface NotificationDetailParams {
  params: {
    id: string
  }
}

export default function NotificationDetailRoute({ params }: NotificationDetailParams) {
  return <NotificationDetailsPage id={params.id} />
}
