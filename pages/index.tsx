import Head from "next/head";
import Link from "next/link";
import {
  Button,
  TextInput,
  Card,
  Badge,
  Alert,
  Switch,
  Group,
  Paper,
  Text,
  useMantineColorScheme,
  useComputedColorScheme,
} from "@mantine/core";

export default function Home() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("dark", {
    getInitialValueInEffect: true,
  });
  const isDark = computedColorScheme === "dark";

  const handleToggleTheme = () => {
    setColorScheme(isDark ? "light" : "dark");
  };

  return (
    <div>
      <Head>
        <title>Logan Pfahler</title>
        <meta name="description" content="Learn about Logan Pfahler" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Paper component="main" mih="100vh" p="xl">
        <div className="flex flex-col gap-4 items-center">
          <Group mb="lg">
            <Button variant="filled">Filled Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="subtle">Subtle Button</Button>
            <Button component={Link} href="/page2" variant="filled">
              Go to Page 2
            </Button>
          </Group>

          <TextInput label="Your name" placeholder="Type here..." />

          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="sm">
              <Text fw={500}>This is a card</Text>
              <Badge>Badge</Badge>
            </Group>
            <Text size="sm">
              You can change the colors of this theme inside the theme in
              _app.tsx
            </Text>
          </Card>

          <Alert title="Heads up!" radius="md" w={300}>
            This is an alert with your accent color.
          </Alert>

          <Switch
            label={`Switch to ${isDark ? "light" : "dark"} mode`}
            checked={isDark}
            onChange={handleToggleTheme}
            aria-label="Toggle color scheme"
          />

          <Paper shadow="md" radius="lg" p="md" w={300}>
            <Text>Paper block with gray background</Text>
          </Paper>
        </div>
      </Paper>
    </div>
  );
}
