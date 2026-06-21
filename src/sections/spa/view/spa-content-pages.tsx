import { useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useTranslate } from 'src/locales';

import { Iconify } from 'src/components/iconify';

import {
  spaMeta,
  spaGallery,
  spaServices,
  spaPackages,
  spaBlogPosts,
  spaContactInfo,
  SPA_PAGE_IMAGES,
  spaCareerOpenings,
  spaTrainingPrograms,
} from '../spa-pages-data';

import type { SpaLang } from '../spa-pages-data';

// ----------------------------------------------------------------------

function useSpaLang(): SpaLang {
  const { currentLang } = useTranslate();

  return currentLang.value === 'vi' ? 'vi' : 'en';
}

function PageHero({ image, title, subtitle }: { image: string; title: string; subtitle: string }) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 12, md: 18 },
        color: 'common.white',
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundImage: `linear-gradient(90deg, rgba(22, 28, 36, 0.82), rgba(22, 28, 36, 0.34)), url(${image})`,
      }}
    >
      <Container>
        <Stack spacing={3} sx={{ maxWidth: 760 }}>
          <Chip
            color="primary"
            label="Serenity Spa"
            sx={{ width: 'fit-content', color: 'primary.contrastText' }}
          />
          <Typography variant="h1">{title}</Typography>
          <Typography variant="h5" sx={{ opacity: 0.84, lineHeight: 1.6 }}>
            {subtitle}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              component={RouterLink}
              href={paths.spa.booking}
              size="large"
              variant="contained"
            >
              Đặt lịch / Book now
            </Button>
            <Button
              component={RouterLink}
              href={paths.spa.contact}
              size="large"
              variant="outlined"
              sx={{ color: 'common.white', borderColor: 'common.white' }}
            >
              Liên hệ / Contact
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <Stack
      spacing={2}
      sx={{ mb: 6, textAlign: align, alignItems: align === 'center' ? 'center' : 'flex-start' }}
    >
      <Typography variant="overline" sx={{ color: 'primary.main' }}>
        {eyebrow}
      </Typography>
      <Typography variant="h2">{title}</Typography>
      {subtitle && (
        <Typography sx={{ maxWidth: 720, color: 'text.secondary' }}>{subtitle}</Typography>
      )}
    </Stack>
  );
}

function CtaBanner() {
  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Card
        sx={{
          p: { xs: 3, md: 5 },
          color: 'common.white',
          background: 'linear-gradient(135deg, #6D9886 0%, #2F4F4F 100%)',
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          alignItems={{ xs: 'flex-start', md: 'center' }}
          justifyContent="space-between"
        >
          <Stack spacing={1}>
            <Typography variant="h3">Sẵn sàng bắt đầu hành trình thư giãn?</Typography>
            <Typography sx={{ opacity: 0.82 }}>
              Ready to start your wellness journey with Serenity Spa?
            </Typography>
          </Stack>
          <Button component={RouterLink} href={paths.spa.booking} size="large" variant="contained">
            Đặt lịch online
          </Button>
        </Stack>
      </Card>
    </Container>
  );
}

function ServiceCard({ service }: { service: (typeof spaServices)[number] }) {
  const lang = useSpaLang();

  return (
    <Card sx={{ height: 1 }}>
      <Box
        component="img"
        src={service.image}
        alt={service.title[lang]}
        sx={{ width: 1, height: 240, objectFit: 'cover' }}
      />
      <CardContent>
        <Stack spacing={2}>
          <Iconify icon={service.icon} width={40} sx={{ color: 'primary.main' }} />
          <Stack spacing={0.75}>
            <Typography variant="h5">{service.title[lang]}</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {service.subtitle[lang]}
            </Typography>
          </Stack>
          <Typography sx={{ color: 'text.secondary' }}>{service.description[lang]}</Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip size="small" label={service.duration[lang]} />
            <Chip color="primary" size="small" label={service.price[lang]} variant="soft" />
          </Stack>
          <Button
            component={RouterLink}
            href={paths.spa.serviceDetails(service.slug)}
            variant="outlined"
          >
            {lang === 'vi' ? 'Xem chi tiết' : 'View details'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

function PackageCard({ item }: { item: (typeof spaPackages)[number] }) {
  const lang = useSpaLang();

  return (
    <Card sx={{ height: 1, border: item.popular ? 2 : 0, borderColor: 'primary.main' }}>
      <CardContent>
        <Stack spacing={3}>
          <Stack spacing={1}>
            {item.popular && (
              <Chip
                color="primary"
                label={lang === 'vi' ? 'Phổ biến' : 'Popular'}
                sx={{ width: 'fit-content' }}
              />
            )}
            <Typography variant="h4">{item.name[lang]}</Typography>
            <Typography sx={{ color: 'text.secondary' }}>{item.caption[lang]}</Typography>
          </Stack>
          <Typography variant="h3" color="primary.main">
            {item.price[lang]}
          </Typography>
          <Divider />
          <Stack spacing={1.5}>
            {item.features[lang].map((feature) => (
              <Stack key={feature} direction="row" spacing={1.5}>
                <Iconify icon="solar:check-circle-bold" sx={{ color: 'success.main' }} />
                <Typography variant="body2">{feature}</Typography>
              </Stack>
            ))}
          </Stack>
          <Button
            component={RouterLink}
            href={paths.spa.booking}
            variant={item.popular ? 'contained' : 'outlined'}
          >
            {lang === 'vi' ? 'Chọn gói' : 'Choose package'}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export function SpaAboutPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.aboutHero}
        title={spaMeta.about.title[lang]}
        subtitle={spaMeta.about.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={5} alignItems="center">
          <Grid xs={12} md={6}>
            <Stack spacing={3}>
              <SectionTitle
                align="left"
                eyebrow={lang === 'vi' ? 'Câu chuyện' : 'Our story'}
                title={
                  lang === 'vi'
                    ? 'Spa đô thị cho lối sống cân bằng'
                    : 'An urban spa for balanced living'
                }
                subtitle={
                  lang === 'vi'
                    ? 'Chúng tôi tin rằng chăm sóc sức khỏe không phải là xa xỉ, mà là thói quen cần được cá nhân hóa và duy trì đều đặn.'
                    : 'We believe wellness is not a luxury, but a personalized routine that deserves consistent care.'
                }
              />
              {[
                lang === 'vi'
                  ? 'Đội ngũ kỹ thuật viên được đào tạo định kỳ về giải phẫu, vệ sinh, giao tiếp và chăm sóc khách hàng.'
                  : 'Therapists are trained regularly in anatomy, hygiene, communication, and guest care.',
                lang === 'vi'
                  ? 'Không gian được thiết kế theo triết lý Zen: ít nhiễu, nhiều ánh sáng tự nhiên, hương thơm dịu và âm thanh chữa lành.'
                  : 'The space follows a Zen philosophy: less noise, more natural light, gentle scent, and healing sound.',
                lang === 'vi'
                  ? 'Mỗi liệu trình đều bắt đầu bằng tư vấn nhanh để đảm bảo mức lực, sản phẩm và mục tiêu phù hợp.'
                  : 'Every treatment begins with a short consultation to align pressure, products, and goals.',
              ].map((item) => (
                <Stack key={item} direction="row" spacing={2}>
                  <Iconify
                    icon="solar:leaf-bold-duotone"
                    width={28}
                    sx={{ color: 'primary.main' }}
                  />
                  <Typography sx={{ color: 'text.secondary' }}>{item}</Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>
          <Grid xs={12} md={6}>
            <Grid container spacing={2}>
              {[
                ['12+', lang === 'vi' ? 'năm kinh nghiệm' : 'years of experience'],
                ['24k+', lang === 'vi' ? 'lượt khách chăm sóc' : 'guest visits'],
                ['4.9/5', lang === 'vi' ? 'điểm hài lòng' : 'guest rating'],
                ['100%', lang === 'vi' ? 'sản phẩm chọn lọc' : 'curated products'],
              ].map(([value, label]) => (
                <Grid key={label} xs={6}>
                  <Card sx={{ p: 3, textAlign: 'center' }}>
                    <Typography variant="h3" color="primary.main">
                      {value}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {label}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
      <CtaBanner />
    </>
  );
}

export function SpaServicesPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.servicesHero}
        title={spaMeta.services.title[lang]}
        subtitle={spaMeta.services.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <SectionTitle
          eyebrow={lang === 'vi' ? 'Danh mục' : 'Menu'}
          title={lang === 'vi' ? 'Liệu trình nổi bật' : 'Featured treatments'}
          subtitle={
            lang === 'vi'
              ? 'Mỗi dịch vụ có trang chi tiết riêng để khách hàng dễ chọn trước khi đặt lịch.'
              : 'Each service has a dedicated detail page so guests can choose confidently before booking.'
          }
        />
        <Grid container spacing={3}>
          {spaServices.map((service) => (
            <Grid key={service.slug} xs={12} sm={6} md={4}>
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>
      </Container>
      <CtaBanner />
    </>
  );
}

export function SpaServiceDetailsPageView() {
  const lang = useSpaLang();
  const { slug = spaServices[0].slug } = useParams();
  const service = spaServices.find((item) => item.slug === slug) ?? spaServices[0];

  return (
    <>
      <PageHero
        image={service.image}
        title={service.title[lang]}
        subtitle={service.description[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={5}>
          <Grid xs={12} md={7}>
            <Stack spacing={4}>
              <SectionTitle
                align="left"
                eyebrow={lang === 'vi' ? 'Chi tiết dịch vụ' : 'Service details'}
                title={service.subtitle[lang]}
                subtitle={service.description[lang]}
              />
              <Grid container spacing={2}>
                {service.outcomes[lang].map((outcome) => (
                  <Grid key={outcome} xs={12} sm={4}>
                    <Card sx={{ p: 2.5, height: 1 }}>
                      <Iconify
                        icon="solar:star-bold-duotone"
                        width={28}
                        sx={{ mb: 1, color: 'warning.main' }}
                      />
                      <Typography variant="subtitle1">{outcome}</Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
              <Card sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Typography variant="h4">
                    {lang === 'vi' ? 'Quy trình' : 'Treatment flow'}
                  </Typography>
                  {service.process[lang].map((step, index) => (
                    <Stack key={step} direction="row" spacing={2} alignItems="center">
                      <Chip color="primary" label={index + 1} />
                      <Typography>{step}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Card>
            </Stack>
          </Grid>
          <Grid xs={12} md={5}>
            <Card sx={{ p: 3, position: { md: 'sticky' }, top: { md: 96 } }}>
              <Stack spacing={3}>
                <Typography variant="h4">
                  {lang === 'vi' ? 'Thông tin nhanh' : 'Quick info'}
                </Typography>
                <Stack spacing={1.5}>
                  <Chip
                    icon={<Iconify icon="solar:clock-circle-bold" />}
                    label={service.duration[lang]}
                  />
                  <Chip
                    icon={<Iconify icon="solar:tag-price-bold" />}
                    label={service.price[lang]}
                  />
                </Stack>
                <Button
                  component={RouterLink}
                  href={paths.spa.booking}
                  size="large"
                  variant="contained"
                >
                  {lang === 'vi' ? 'Đặt dịch vụ này' : 'Book this service'}
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.spa.services}
                  size="large"
                  variant="outlined"
                >
                  {lang === 'vi' ? 'Xem tất cả dịch vụ' : 'View all services'}
                </Button>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export function SpaTrainingPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.trainingHero}
        title={spaMeta.training.title[lang]}
        subtitle={spaMeta.training.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <SectionTitle
          eyebrow={lang === 'vi' ? 'Học viện' : 'Academy'}
          title={lang === 'vi' ? 'Lộ trình học thực chiến' : 'Practice-first learning paths'}
          subtitle={
            lang === 'vi'
              ? 'Học viên được học lý thuyết ngắn, thực hành nhiều và nhận phản hồi trực tiếp từ trainer.'
              : 'Students learn concise theory, practice extensively, and receive direct trainer feedback.'
          }
        />
        <Grid container spacing={3}>
          {spaTrainingPrograms.map((program) => (
            <Grid key={program.title[lang]} xs={12} md={4}>
              <Card sx={{ p: 3, height: 1 }}>
                <Stack spacing={2.5}>
                  <Chip label={program.duration[lang]} sx={{ width: 'fit-content' }} />
                  <Typography variant="h4">{program.title[lang]}</Typography>
                  {program.points[lang].map((point) => (
                    <Stack key={point} direction="row" spacing={1.5}>
                      <Iconify icon="solar:check-circle-bold" sx={{ color: 'success.main' }} />
                      <Typography variant="body2">{point}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <CtaBanner />
    </>
  );
}

export function SpaBlogPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.wellnessHero}
        title={spaMeta.blog.title[lang]}
        subtitle={spaMeta.blog.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={3}>
          {spaBlogPosts.map((post) => (
            <Grid key={post.slug} xs={12} md={4}>
              <Card sx={{ height: 1 }}>
                <Box
                  component="img"
                  src={post.image}
                  alt={post.title[lang]}
                  sx={{ width: 1, height: 240, objectFit: 'cover' }}
                />
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Chip size="small" label={post.category[lang]} />
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {post.readTime[lang]}
                      </Typography>
                    </Stack>
                    <Typography variant="h5">{post.title[lang]}</Typography>
                    <Typography sx={{ color: 'text.secondary' }}>{post.excerpt[lang]}</Typography>
                    <Button
                      component={RouterLink}
                      href={paths.spa.blogDetails(post.slug)}
                      variant="outlined"
                    >
                      {lang === 'vi' ? 'Đọc bài viết' : 'Read article'}
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function SpaBlogDetailsPageView() {
  const lang = useSpaLang();
  const { slug = spaBlogPosts[0].slug } = useParams();
  const post = spaBlogPosts.find((item) => item.slug === slug) ?? spaBlogPosts[0];

  return (
    <>
      <PageHero image={post.image} title={post.title[lang]} subtitle={post.excerpt[lang]} />
      <Container sx={{ py: { xs: 8, md: 12 }, maxWidth: 900 }}>
        <Stack spacing={3}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip color="primary" label={post.category[lang]} />
            <Typography sx={{ color: 'text.secondary' }}>{post.readTime[lang]}</Typography>
          </Stack>
          {post.body[lang].map((paragraph) => (
            <Typography
              key={paragraph}
              variant="h6"
              sx={{ color: 'text.secondary', lineHeight: 1.8 }}
            >
              {paragraph}
            </Typography>
          ))}
          <Button
            component={RouterLink}
            href={paths.spa.blog}
            variant="outlined"
            sx={{ width: 'fit-content' }}
          >
            {lang === 'vi' ? 'Quay lại blog' : 'Back to blog'}
          </Button>
        </Stack>
      </Container>
    </>
  );
}

export function SpaCareersPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.careersHero}
        title={spaMeta.careers.title[lang]}
        subtitle={spaMeta.careers.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={3}>
          {spaCareerOpenings.map((job) => (
            <Grid key={job.role[lang]} xs={12} md={4}>
              <Card sx={{ p: 3, height: 1 }}>
                <Stack spacing={2}>
                  <Typography variant="h4">{job.role[lang]}</Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip label={job.location[lang]} />
                    <Chip label={job.type[lang]} />
                  </Stack>
                  <Typography sx={{ color: 'text.secondary' }}>
                    {lang === 'vi'
                      ? 'Ứng viên yêu nghề dịch vụ, giao tiếp tốt và sẵn sàng học quy trình Serenity.'
                      : 'Ideal for service-minded candidates with strong communication and willingness to learn Serenity workflows.'}
                  </Typography>
                  <Button component={RouterLink} href={paths.spa.contact} variant="outlined">
                    {lang === 'vi' ? 'Ứng tuyển' : 'Apply'}
                  </Button>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function SpaOffersPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.membershipHero}
        title={spaMeta.offers.title[lang]}
        subtitle={spaMeta.offers.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={3}>
          {spaPackages.map((item) => (
            <Grid key={item.name[lang]} xs={12} md={4}>
              <PackageCard item={item} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function SpaContactPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.contactHero}
        title={spaMeta.contact.title[lang]}
        subtitle={spaMeta.contact.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={4}>
          <Grid xs={12} md={5}>
            <Stack spacing={2.5}>
              {spaContactInfo.map((item) => (
                <Card key={item.label[lang]} sx={{ p: 2.5 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Iconify icon={item.icon} width={32} sx={{ color: 'primary.main' }} />
                    <Stack>
                      <Typography variant="subtitle2">{item.label[lang]}</Typography>
                      <Typography sx={{ color: 'text.secondary' }}>{item.value}</Typography>
                    </Stack>
                  </Stack>
                </Card>
              ))}
              <Box
                component="iframe"
                title="Serenity Spa map"
                src="https://www.google.com/maps?q=District%201%20Ho%20Chi%20Minh%20City&output=embed"
                sx={{ width: 1, height: 320, border: 0, borderRadius: 2 }}
              />
            </Stack>
          </Grid>
          <Grid xs={12} md={7}>
            <Card component="form" sx={{ p: { xs: 3, md: 4 } }}>
              <Stack spacing={2.5}>
                <Typography variant="h3">
                  {lang === 'vi' ? 'Gửi thông tin liên hệ' : 'Send a message'}
                </Typography>
                <TextField fullWidth label={lang === 'vi' ? 'Họ và tên' : 'Full name'} />
                <TextField fullWidth label={lang === 'vi' ? 'Số điện thoại' : 'Phone number'} />
                <TextField fullWidth label="Email" />
                <TextField
                  fullWidth
                  label={lang === 'vi' ? 'Nội dung cần tư vấn' : 'How can we help?'}
                  multiline
                  rows={5}
                />
                <Button size="large" variant="contained">
                  {lang === 'vi' ? 'Gửi liên hệ' : 'Send message'}
                </Button>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export function SpaBookingPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.bookingHero}
        title={spaMeta.booking.title[lang]}
        subtitle={spaMeta.booking.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 }, maxWidth: 920 }}>
        <Card component="form" sx={{ p: { xs: 3, md: 5 } }}>
          <Stack spacing={3}>
            <Typography variant="h3">
              {lang === 'vi' ? 'Thông tin đặt lịch' : 'Booking information'}
            </Typography>
            <Grid container spacing={2.5}>
              <Grid xs={12} sm={6}>
                <TextField fullWidth label={lang === 'vi' ? 'Họ và tên' : 'Full name'} />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField fullWidth label={lang === 'vi' ? 'Số điện thoại' : 'Phone number'} />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField fullWidth label="Email" />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  label={lang === 'vi' ? 'Ngày mong muốn' : 'Preferred date'}
                  type="date"
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label={lang === 'vi' ? 'Dịch vụ' : 'Service'}
                  defaultValue={spaServices[0].slug}
                >
                  {spaServices.map((service) => (
                    <MenuItem key={service.slug} value={service.slug}>
                      {service.title[lang]}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label={lang === 'vi' ? 'Khung giờ' : 'Time slot'}
                  defaultValue="10:00"
                >
                  {['10:00', '13:30', '16:00', '19:00'].map((time) => (
                    <MenuItem key={time} value={time}>
                      {time}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid xs={12}>
                <TextField
                  fullWidth
                  label={lang === 'vi' ? 'Ghi chú' : 'Notes'}
                  multiline
                  rows={4}
                />
              </Grid>
            </Grid>
            <Button size="large" variant="contained">
              {lang === 'vi' ? 'Gửi yêu cầu đặt lịch' : 'Submit booking request'}
            </Button>
          </Stack>
        </Card>
      </Container>
    </>
  );
}

export function SpaGalleryPageView() {
  const lang = useSpaLang();

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.galleryHero}
        title={spaMeta.gallery.title[lang]}
        subtitle={spaMeta.gallery.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <SectionTitle
          eyebrow="VI / EN"
          title={lang === 'vi' ? 'Hình ảnh & chú thích song ngữ' : 'Images with bilingual captions'}
          subtitle={
            lang === 'vi'
              ? 'Đổi ngôn ngữ ở header để xem nội dung gallery bằng tiếng Anh hoặc tiếng Việt.'
              : 'Switch language in the header to view the gallery in English or Vietnamese.'
          }
        />
        <Grid container spacing={3}>
          {spaGallery.map((item) => (
            <Grid key={item.title[lang]} xs={12} sm={6} md={4}>
              <Card sx={{ height: 1 }}>
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title[lang]}
                  sx={{ width: 1, height: 280, objectFit: 'cover' }}
                />
                <CardContent>
                  <Stack spacing={1.5}>
                    <Chip size="small" label={item.category[lang]} sx={{ width: 'fit-content' }} />
                    <Typography variant="h5">{item.title[lang]}</Typography>
                    <Typography sx={{ color: 'text.secondary' }}>{item.caption[lang]}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function SpaWellnessPageView() {
  const lang = useSpaLang();
  const tips = [
    {
      icon: 'solar:cup-hot-bold-duotone',
      title: { vi: 'Uống nước ấm', en: 'Drink warm water' },
      text: {
        vi: 'Bổ sung nước sau massage giúp cơ thể đào thải tốt hơn.',
        en: 'Hydration after massage supports natural recovery.',
      },
    },
    {
      icon: 'solar:sun-bold-duotone',
      title: { vi: 'Chống nắng kỹ', en: 'Protect from sun' },
      text: {
        vi: 'Sau facial, hãy dùng SPF và hạn chế nắng gắt trong 24 giờ.',
        en: 'After facials, use SPF and avoid harsh sun for 24 hours.',
      },
    },
    {
      icon: 'solar:moon-bold-duotone',
      title: { vi: 'Ngủ sớm', en: 'Sleep early' },
      text: {
        vi: 'Giấc ngủ sâu kéo dài hiệu quả thư giãn và phục hồi da.',
        en: 'Deep sleep extends relaxation and skin recovery benefits.',
      },
    },
  ];

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.wellnessHero}
        title={spaMeta.wellness.title[lang]}
        subtitle={spaMeta.wellness.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={3}>
          {tips.map((tip) => (
            <Grid key={tip.title[lang]} xs={12} md={4}>
              <Card sx={{ p: 3, height: 1 }}>
                <Stack spacing={2}>
                  <Iconify icon={tip.icon} width={40} sx={{ color: 'primary.main' }} />
                  <Typography variant="h4">{tip.title[lang]}</Typography>
                  <Typography sx={{ color: 'text.secondary' }}>{tip.text[lang]}</Typography>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export function SpaMembershipPageView() {
  const lang = useSpaLang();
  const benefits = [
    lang === 'vi' ? 'Tích điểm 5% cho mỗi hóa đơn dịch vụ' : 'Earn 5% points on every service bill',
    lang === 'vi'
      ? 'Ưu tiên đặt lịch cuối tuần và phòng VIP'
      : 'Priority weekend booking and VIP rooms',
    lang === 'vi'
      ? 'Quà sinh nhật và kiểm tra da miễn phí mỗi quý'
      : 'Birthday gifts and quarterly complimentary skin checks',
    lang === 'vi'
      ? 'Lịch chăm sóc định kỳ được nhắc tự động'
      : 'Automated reminders for recurring care plans',
  ];

  return (
    <>
      <PageHero
        image={SPA_PAGE_IMAGES.membershipHero}
        title={spaMeta.membership.title[lang]}
        subtitle={spaMeta.membership.subtitle[lang]}
      />
      <Container sx={{ py: { xs: 8, md: 12 } }}>
        <Card sx={{ p: { xs: 3, md: 5 } }}>
          <Grid container spacing={4} alignItems="center">
            <Grid xs={12} md={5}>
              <Typography variant="h2">
                {lang === 'vi' ? 'Serenity Club' : 'Serenity Club'}
              </Typography>
              <Typography sx={{ mt: 2, color: 'text.secondary' }}>
                {lang === 'vi'
                  ? 'Chương trình hội viên giúp khách hàng duy trì thói quen chăm sóc đều đặn với chi phí tối ưu.'
                  : 'A membership program that helps guests keep a consistent care routine at better value.'}
              </Typography>
            </Grid>
            <Grid xs={12} md={7}>
              <Stack spacing={2}>
                {benefits.map((benefit) => (
                  <Stack key={benefit} direction="row" spacing={1.5}>
                    <Iconify icon="solar:verified-check-bold" sx={{ color: 'success.main' }} />
                    <Typography>{benefit}</Typography>
                  </Stack>
                ))}
                <Link component={RouterLink} href={paths.spa.contact} variant="subtitle1">
                  {lang === 'vi'
                    ? 'Liên hệ để kích hoạt hội viên'
                    : 'Contact us to activate membership'}
                </Link>
              </Stack>
            </Grid>
          </Grid>
        </Card>
      </Container>
    </>
  );
}
