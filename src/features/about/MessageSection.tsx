import type { FC } from 'react';
import { Card } from '@/shared/ui/Card';
import { Section } from '@/shared/ui/Section';
import { Tabs } from '@/shared/ui/Tabs';
import { SectionHeading } from '@/shared/ui/Typography';
import styles from './MessageSection.module.css';

const NonBelieversMessage: FC = () => {
  return (
    <Card className={styles.card}>
      <p>
        There is true abundant life. Without true abundant life, people perish. To keep things from perishing, they
        must be preserved.
      </p>
      <p>
        There is a God who exists that has extended the free gift of Jesus Christ. Placing our faith in Him guarantees
        us safety, deliverance, healing: total preservation. We are preserved (kept alive) eternally. <em>Sozo</em>{' '}
        preservation is the preservation from God that makes one whole. It meets us physically and spiritually. We are
        delivered from the penalty of sin, freed from the power of sin, and will experience being rescued from the
        presence of sin. The way to receive this is to let go of what was believed to provide it before and believe in
        Jesus.
      </p>
    </Card>
  );
};

const BelieversMessage: FC = () => {
  return (
    <Card className={styles.card}>
      <p>
        Things would not need to be revived if they were preserved. There is a push in the spirit for believers to be a
        means of preservation. We are described as the salt of the Earth and are cautioned that when salt loses its
        inherent quality of being salt it is thrown out. Salt is a means of preservation.
      </p>
      <p>
        By reflecting Jesus Christ in a city or nation where people are perishing, there is preservation. Believers
        shouldn’t be discouraged from interceding for their city, displaying the love of God through action, or
        actively sharing the message of Jesus Christ with others.
      </p>
    </Card>
  );
};

export const MessageSection: FC = () => {
  return (
    <Section>
      <Tabs
        label="Our message"
        heading={<SectionHeading eyebrow="Preservation" title="Our message" />}
        items={[
          { id: 'non-believers', label: 'Non-believers', content: <NonBelieversMessage /> },
          { id: 'believers', label: 'Believers', content: <BelieversMessage /> },
        ]}
      />
    </Section>
  );
};
