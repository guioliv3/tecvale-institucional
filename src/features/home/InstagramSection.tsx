import { useEffect, useRef, useState } from 'react'
import { Eyebrow } from '@/components/ui/Eyebrow'

const instagramUrl = 'https://www.instagram.com/tecvaleconstrutora/'
const feedUrl = 'https://feeds.behold.so/3va4dzQidHdIK5KDevfg'

type BeholdPost = {
  id: string
  permalink: string
  caption?: string
  prunedCaption?: string
  altText?: string
  mediaUrl?: string
  thumbnailUrl?: string
  sizes?: { medium?: { mediaUrl?: string } }
}

function InstagramPostCard({ post, profilePictureUrl, onProfilePictureError }: {
  post: BeholdPost
  profilePictureUrl: string | null
  onProfilePictureError: () => void
}) {
  const imageUrl = post.sizes?.medium?.mediaUrl || post.thumbnailUrl || post.mediaUrl
  const caption = post.caption || post.prunedCaption || 'Publicação da Tecvale'
  const previewCaption = caption.replace(/\s+/g, ' ').trim()

  return (
    <article className="min-w-0 border-b border-ink/15 pb-5">
      {profilePictureUrl && (
        <div className="flex items-center gap-3 py-3">
          <img
            src={profilePictureUrl}
            alt=""
            loading="lazy"
            onError={onProfilePictureError}
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <p className="truncate text-xs font-semibold">tecvaleconstrutora</p>
        </div>
      )}

      <a href={post.permalink} target="_blank" rel="noopener noreferrer" aria-label={'Ver publicação da Tecvale no Instagram: ' + caption.slice(0, 80)}>
        <img
          src={imageUrl}
          alt={post.altText || caption.slice(0, 120)}
          loading="lazy"
          className="aspect-[4/5] w-full bg-surface object-contain"
        />
      </a>

      <p className="mt-3 line-clamp-5 h-[6.25rem] text-xs leading-relaxed text-muted">{previewCaption}</p>
      <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex text-xs text-wine hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
      >
        Ver publicação no Instagram ↗
      </a>
    </article>
  )
}

export function InstagramSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [posts, setPosts] = useState<BeholdPost[]>([])
  const [profilePictureUrl, setProfilePictureUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    const section = sectionRef.current
    if (!section) return

    const loadFeed = () => fetch(feedUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Feed indisponível')
        return response.json() as Promise<{ posts?: BeholdPost[]; profilePictureUrl?: string }>
      })
      .then((feed) => {
        if (!Array.isArray(feed.posts)) throw new Error('Feed inválido')
        setProfilePictureUrl(
          typeof feed.profilePictureUrl === 'string' && feed.profilePictureUrl.startsWith('https://')
            ? feed.profilePictureUrl
            : null,
        )
        setPosts(feed.posts.filter((post) =>
          post != null
          && typeof post.id === 'string'
          && typeof post.permalink === 'string'
          && post.permalink.startsWith('https://www.instagram.com/')
          && typeof (post.sizes?.medium?.mediaUrl || post.thumbnailUrl || post.mediaUrl) === 'string',
        ).slice(0, 4))
      })
      .catch(() => {
        if (!controller.signal.aborted) setPosts([])
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    if (!('IntersectionObserver' in window)) {
      void loadFeed()
      return () => controller.abort()
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void loadFeed()
    }, { rootMargin: '600px 0px' })
    observer.observe(section)

    return () => {
      observer.disconnect()
      controller.abort()
    }
  }, [])

  return (
    <section ref={sectionRef} data-reveal className="py-20 md:py-28">
      <div className="frame-x mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-t border-ink/15 pt-8 md:grid-cols-12 md:gap-12 md:pt-10">
          <div className="md:col-span-8">
            <Eyebrow>Instagram · @tecvaleconstrutora</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-3xl md:text-5xl">Acompanhe de perto o que estamos construindo.</h2>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 text-sm text-wine transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine md:col-span-4 md:justify-self-end"
          >
            Ver perfil no Instagram
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-x-7">
            {posts.map((post) => (
              <InstagramPostCard
                key={post.id}
                post={post}
                profilePictureUrl={profilePictureUrl}
                onProfilePictureError={() => setProfilePictureUrl(null)}
              />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-sm text-muted" role="status">
            {loading ? 'Carregando publicações…' : 'As publicações estão indisponíveis no momento. Acesse o perfil no Instagram.'}
          </p>
        )}
      </div>
    </section>
  )
}
