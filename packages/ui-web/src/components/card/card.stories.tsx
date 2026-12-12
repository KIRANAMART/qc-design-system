import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge/badge.js';
import { Button } from '../button/button.js';
import { Skeleton } from '../skeleton/skeleton.js';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from './card.js';

const meta = { title: 'Components/Card', component: Card } satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const SalesCard = () => (
  <Card className='w-80'>
    <CardHeader>
      <CardTitle>Today&apos;s sales</CardTitle>
      <CardDescription>All dark stores, Bengaluru</CardDescription>
      <CardAction>
        <Badge variant='success'>+12%</Badge>
      </CardAction>
    </CardHeader>
    <CardContent className='text-3xl font-bold'>₹1,24,500</CardContent>
    <CardFooter>
      <Button variant='outline' size='sm'>
        View report
      </Button>
    </CardFooter>
  </Card>
);

const LoadingCard = () => (
  <Card className='w-80' role='status' aria-busy='true' aria-label='Loading sales'>
    <CardHeader>
      <Skeleton className='h-4 w-32' />
      <Skeleton className='h-3 w-44' />
    </CardHeader>
    <CardContent>
      <Skeleton className='h-8 w-40' />
    </CardContent>
  </Card>
);

export const Default: Story = { render: () => <SalesCard /> };
export const Loading: Story = { render: () => <LoadingCard /> };
export const Dark: Story = { render: () => <SalesCard />, globals: { theme: 'dark' } };
