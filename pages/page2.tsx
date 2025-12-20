import Head from "next/head";
import Link from "next/link";
import { Paper, Stack, Text, Button, Title } from "@mantine/core";

export default function Page2() {
  return (
    <div>
      <Head>
        <title>Logan Pfahler - Page 2</title>
        <meta name="description" content="Learn about Logan Pfahler" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Paper
        component="main"
        mih="100vh"
        px="xl"
        py="xl"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <Stack align="center" gap="md">
          <Title order={2}>Page 2</Title>
          <Text size="lg" maw={360}>
            Here is page 2. Use the button below to head back to the homepage.
          </Text>
          <Button component={Link} href="/" variant="outline" color="redBrand">
            Return to Home
          </Button>
        </Stack>
      </Paper>
    </div>
  );
}
